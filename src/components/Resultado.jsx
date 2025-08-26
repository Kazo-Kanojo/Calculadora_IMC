import Tabela from './TabelaImc' 
import '../css/global.css'
import '../css/resultado.css'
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