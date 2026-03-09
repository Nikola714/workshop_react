import { useEffect, useState } from "react"
import CharacterCard from "../components/CharacterCard"

export default function Characters(){
    const [characters, setCharacters] =  useState([])

    const getAllCharacters = async () =>{
        try{
            const response = await fetch('https://rickandmortyapi.com/api/character')
            const data = await response.json()
            console.log(data)
    
            setCharacters(data.results)
        }catch(err){
            console.error(err)
        }

    }
    console.log(characters)

    //koble til livsyrklus
    useEffect(()=>{
        getAllCharacters()
    }, [])


    return (
        <main>
            <h1>Karakterer</h1>
        <section>
            {characters?.map((char) => <CharacterCard key={char.id} char={char}/>)}
        </section>

        </main>
    )
    
}