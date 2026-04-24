from sqlalchemy import Column, Integer, String, Float
from sqlalchemy.orm import declarative_base

Base = declarative_base()

class CustomerRecord(Base):
    __tablename__ = "customer_records"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String)
    age = Column(Integer)
    gender = Column(String)
    education = Column(String)
    occupation = Column(String)
    married = Column(String)
    dependents = Column(Integer)
    total_active_loan = Column(Integer)
    late_payment_30_days = Column(Integer)
    loan_amount = Column(Float)
    annual_income = Column(Float)
    dti_ratio = Column(Float)
    avg_monthly_spend = Column(Float)
    credit_history = Column(String)
    cibil_score = Column(Integer)
    tier_city = Column(String)
    default_label = Column(Integer)
    fraud_rate = Column(Float)
    avg_transaction_amt = Column(Float)
    final_risk_score = Column(Float)
