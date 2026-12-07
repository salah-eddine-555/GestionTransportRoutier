import {useEffect , useState} from 'react';
import {useParams, useNavigate} from 'react-router-dom';
import type {Remorque} from '../../../types/remorque.types';
import {getRemorqueById} from '../../../services/remorqueService';


export default function RemorqueDetails(){
    const [detail, setDetail] = useState<Remorque | null>(null)
    const navigate = useNavigate();
    const {id} = useParams();

    const getDetails = async(id: string) => {
        try{
            const res = await getRemorqueById(id);
            setDetail(res.data);
        }catch(err){ console.log(err)}
    }

    useEffect(() => {
        if(id){
            getDetails(id);
        }
        
    }, [id]);

    if(!detail){
        return <p>chargement ...</p>
    }

    return (
        <div>
            <h2>Details de Remorque</h2>
            <button onClick={()=> navigate("/admin/remorques")}>back</button>    
            <p>Immatriculation : {detail.immatriculation}</p>
            <p>Type : {detail.type}</p>
            <p>Kilométrage : {detail.kilometrage} km</p>
            <p>État : {detail.etat}</p>
        </div>
    )
        
}