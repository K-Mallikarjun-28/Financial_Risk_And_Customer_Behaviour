from fastapi import FastAPI, Depends
from sqlalchemy.orm import Session
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from pydantic import BaseModel
import models

SQLALCHEMY_DATABASE_URL = "sqlite:///./sql_app.db"
engine = create_engine(SQLALCHEMY_DATABASE_URL, connect_args={"check_same_thread": False})
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
models.Base.metadata.create_all(bind=engine)

app = FastAPI()

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

class CustomerCreate(BaseModel):
    name: str
    age: int
    gender: str
    education: str
    occupation: str
    married: str
    dependents: int
    total_active_loan: int
    late_payment_30_days: int
    loan_amount: float
    annual_income: float
    dti_ratio: float
    avg_monthly_spend: float
    credit_history: str
    cibil_score: int
    tier_city: str
    default_label: int
    fraud_rate: float
    avg_transaction_amt: float
    final_risk_score: float

@app.post("/api/predict")
def predict_risk(customer: CustomerCreate, db: Session = Depends(get_db)):
    # Here we mock out actual inference. In reality, pass to ML model.
    # We will just write it to the DB and return the known mock scores for now.
    db_customer = models.CustomerRecord(**customer.model_dump())
    db.add(db_customer)
    db.commit()
    db.refresh(db_customer)
    return {"message": "Success", "risk_score": db_customer.final_risk_score, "default_prediction": db_customer.default_label}
