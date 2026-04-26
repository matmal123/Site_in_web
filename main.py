from fastapi import FastAPI
from fastapi.responses import FileResponse
import webbrowser


app = FastAPI()

@app.get("/")
async def root():
    return FileResponse("index.html")

@app.get("/hello")
async def say_hello():
    webbrowser.open("google.com")
    return {"message": "ok"}



import uvicorn
# ... ваш существующий код ...

if __name__ == "__main__":
    uvicorn.run(app, host="127.0.0.1", port=8000, log_level="info")