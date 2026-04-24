import uvicorn
from fastapi import FastAPI
from fastapi.middleware.wsgi import WSGIMiddleware
from flask_app import app as flask_app
from api import app as fastapi_app

# Main application that routes API requests to FastAPI and everything else to Flask
main_app = FastAPI(title="FinTech Risk Platform Main Application")

# Mount FastAPI app at /api. Actually since api is its own FastAPI, we can just merge its routes
# or just mount the flask app onto the fastapi app.
fastapi_app.mount("/", WSGIMiddleware(flask_app))

if __name__ == "__main__":
    uvicorn.run("main:fastapi_app", host="0.0.0.0", port=8000, reload=True)
