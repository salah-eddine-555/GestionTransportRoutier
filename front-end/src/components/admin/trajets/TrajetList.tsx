import {useEffect, useState} from 'react';
import * as service from '../../../services/trajetService';
import { useDispatch } from "react-redux";
import {getData} from '../../../redux/store';
import TrajetDetails from './TrajetDetails';
import {trajetFields} from './fieldsTrajet';
import DynamicForm from '../../forms/DynamicForm';



export default function TrajetList(){
    const [openForm, setOpenForm] = useState<boolean>(false);
    const dispatch = useDispatch();
   


    const getAllTrajets = async() => {
        try{
            const res = await service.getAllTrajets();
            // console.log(res.data); 
             dispatch(getData(res.data));

        }catch(err){ console.log(err)}
    }

    useEffect(() => {
         getAllTrajets();
    }, [])

    const handleCreate = (data) => {
        console.log("handle create", data);
    }

    return (
            <div>
                <h2>Trajets </h2>
                <button className="btn btn-primary"  onClick={() => setOpenForm(true)}>
                         Ajouter un trajet
                </button>
                {openForm &&
                    <DynamicForm
                        title="ajouter trajet"
                        fields={trajetFields}
                        onSubmit={handleCreate}
                        submitLabel="Ajouter"
                    />  
                }
                <TrajetDetails />
                
            </div>
        )
}