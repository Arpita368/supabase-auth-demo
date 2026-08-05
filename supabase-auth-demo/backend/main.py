from fastapi import FastAPI,HTTPException
from fastapi.middleware.cors import CORSMiddleware
from schemas import User
from auth import register,login
app=FastAPI()
app.add_middleware(CORSMiddleware,allow_origins=["*"],allow_methods=["*"],allow_headers=["*"])
@app.post("/register")
def reg(u:User):
    try:
        register(u.email,u.password)
        return {"message":"User Registered Successfully"}
    except Exception as e:
        raise HTTPException(400,str(e))
@app.post("/login")
def log(u:User):
    try:
        r=login(u.email,u.password)
        if r.session:
            return {"message":"Logged In Successfully","access_token":r.session.access_token}
        raise HTTPException(401,"Invalid Email or Password")
    except Exception:
        raise HTTPException(401,"Invalid Email or Password")
