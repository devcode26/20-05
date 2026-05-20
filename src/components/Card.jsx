import Leandrinha from "../um/qualquer.png";

function Card() {

    const nome = "Jannik Sinner";
    const esporte = "Tênis";
    const hobby = "Treinar e competir";
    const titulo = "Campeão de Grand Slam";
    const pais = "Itália";

    return(
        <div className="card">
            <h1>{nome}</h1>

            <img
                src={ Leandrinha }
                alt="Jannik Sinner"
                width="200"
            />

            <p>Esporte: {esporte}</p>
            <p>Hobby: {hobby}</p>
            <p>Título: {titulo}</p>
            <p>País: {pais}</p>

        </div>
    )
}

export default Card;