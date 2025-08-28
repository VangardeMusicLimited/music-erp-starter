from fastapi import FastAPI, Depends
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List

app = FastAPI(title="Music ERP Starter")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class Artist(BaseModel):
    id: int
    name: str

artists: List[Artist] = []

@app.get("/")
def root():
    return {"msg": "Music ERP Backend running"}

@app.post("/artists")
def create_artist(artist: Artist):
    artists.append(artist)
    return artist

@app.get("/artists")
def list_artists():
    return artists