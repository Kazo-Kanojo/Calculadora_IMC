const Tabela = (resultado)=>{
    if (resultado < 18.5) {
        return(
            <>
            <td>Abaio do peso</td>
            <td>Abaixo de 18,5</td>
            </>
        );
    }else if(resultado > 18.5 && resultado > 25){
        return(
            <>
            <td>Peso normal</td>
            <td>18.5  - 24,9</td>
            </>
        );
    }else if(resultado > 24 && resultado < 30){
        return(
            <>
            <td>sobre Peso</td>
            <td>25 - 29,9</td>
            </>
        );
    }else if(resultado > 29 && resultado<30){
        return(
            <>
            <td>Obesidade grau 1</td>
            <td>30 -34,9</td>
            </>
        );
    }else{
        <>
        <td>Obesidae morbida</td>
        <td>maior ou igual a 40</td>
        </>
    }
}


function Resultado({resultado}){
    return(
        <div>
            <div className="resultado">
                <h2>Seu imc é de: <span className="imcSpan">{resultado}</span></h2>

            </div>
            <table className="tabela">
                <thead className="tableHeader">
                    <tr>
                    <th>Classificaçã</th>
                    <th>IMC</th>
                    </tr>
                </thead>
                <tbody className="tablebody">
                    <tr>{Tabela(resultado)}</tr>
                </tbody>
            </table>
        </div>
    )
}
export default Resultado