import {useState, useEffect} from 'react';
import {useParams, useNavigate} from 'react-router-dom';
import {getCamionById} from '../../../services/camionService'
import type { Camion} from '../../../types/camion.types';



export default function CamionDetails(){
    const [camion, setCamion] = useState<Camion | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState<boolean>(true);

    const navigate = useNavigate();

    const {id} = useParams();
    
    const getDetailsCamion = async (id: string): Promise<void> => {
        try {   

            setLoading(true);
            const res = await getCamionById(id);
            setCamion(res.data);
           

        }catch(err){
            console.log(err)
            setError("errur lorsque le recuperation details de ce camion ")
        }finally{
            setLoading(false);
        }
    }
    useEffect(() => {
        if(id){
            getDetailsCamion(id)
        }
    }, [id]);

    if(loading) return <p>chargement...</p>
    if(error) return <p>{error}</p>
    if(!camion) return <p>camion introuvable</p>

    return (
        <div className="camion-details-container">

        <div className="details-header">
            <div>
                <h2>Détails du camion</h2>
                <p>Informations générales du véhicule</p>
            </div>

            <button
                className="btn btn-secondary"
                onClick={() => navigate('/admin/camions')}
            >
                Retour
            </button>
        </div>

        <div className="details-card">

            <h4>{camion.immatriculation}</h4>

            <p>Type : {camion.type}</p>

            <p>
                Kilométrage :
                {camion.kilometrage.toLocaleString('fr-FR')} km
            </p>

            <p>État : {camion.etat}</p>

            <p>
                Date de création :
                {new Date(camion.createdAt).toLocaleDateString('fr-FR')}
            </p>

        </div>

    </div>
    )

}