from flask import Flask, Blueprint, render_template, request, redirect, url_for, session
from flask_wtf import FlaskForm
from wtforms import StringField, IntegerField, FloatField, SelectField, SubmitField
from wtforms.validators import DataRequired
import os

app = Flask(__name__)
app.secret_key = os.urandom(24)

bp = Blueprint('main', __name__)

class RiskForm(FlaskForm):
    name = StringField('Name', validators=[DataRequired()])
    age = IntegerField('Age', validators=[DataRequired()])
    gender = SelectField('Gender', choices=[('Male', 'Male'), ('Female', 'Female')])
    education = SelectField('Education', choices=[('Bachelor', 'Bachelor'), ('Master', 'Master'), ('PhD', 'PhD')])
    occupation = SelectField('Occupation', choices=[('Salaried', 'Salaried'), ('Business', 'Business')])
    loan_amount = FloatField('Loan Amount', validators=[DataRequired()])
    annual_income = FloatField('Annual Income', validators=[DataRequired()])
    submit = SubmitField('Evaluate Risk')

@bp.route('/', methods=['GET', 'POST'])
def index():
    form = RiskForm()
    if form.validate_on_submit():
        # Save to session
        session['user_info'] = {
            'name': form.name.data,
            'age': form.age.data,
            'loan_amount': form.loan_amount.data
        }
        return redirect(url_for('main.results'))
    return render_template('risk_form.html', form=form)

@bp.route('/results')
def results():
    user_info = session.get('user_info')
    if not user_info:
        return redirect(url_for('main.index'))
    return render_template('results.html', user_info=user_info)

app.register_blueprint(bp)
