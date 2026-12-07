import {useState, useEffect} from 'react';
import {useNavigate} from 'react-router-dom';
import type {Remorque, CreateRemorque, UpdateRemorque} from '../../../types/remorque.types';
import * as service from '../../../services/remorqueService';
import RemorqueList from './RemorqueList';
import RemorqueModal from './RemorqueModal';


export default function RemorqueListPage(){
    const navigate = useNavigate();
    
    const [remorques, setRemorques] = useState<Remorque[]>([])
    const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
    const [mode, setMode] = useState<'create' | 'edit'>('create');

    const [selectedRemorque, setSelectedRemorque] = useState<Remorque | null>(null);

    const handleFiltrer =  (arg: string) => {
        console.log(arg);


        if(arg === 'disp'){
            setRemorques(prev => (prev.filter(r => r.etat === 'disponible')));

        }else if(arg === 'tous'){
            getAllRemorques();
        }
    }

    const getAllRemorques = async() => {
        try{
            const res = await service.getAllRemorques();
            // console.log('remorques data', res);
            setRemorques(res.data);
        }catch(err){
            console.log('erreur : ',  err)
        }
    }

    const handleOpenCreate = () => {
          console.log('open create modal ');
        setMode('create');
        setSelectedRemorque(null)
      
        setIsModalOpen(true);
    }

    const handleOpenEdit = (remorque: Remorque) => {
        console.log('open edit modal');
        setMode('edit');
        setSelectedRemorque(remorque)
          setIsModalOpen(true);
    }

    const handleCloseModal = () => {
    setIsModalOpen(false);
    };

    const handleArchive = async(id: string) => {
        try{
            const res = await service.archiveRemorque(id);
            console.log(res.message);
            setRemorques(prev => prev.filter(r => r._id !== id));

        }catch(err){
            console.log(err);
        }
    }
    const handleEdit = async() => {
        //
    }
    const handleDetails = async (id: string) => {
            navigate(`/admin/remorques/${id}`);
    }
    

    const handleAdd = async() => {

    }
    const handleSubmit  = async(data:  CreateRemorque) => {
       console.log("onSubmit data", data);

       try{
             if(mode === 'create'){
                const res = await service.createRemorqueRequest(data);

                setRemorques(prev => [...prev, res.data]);

             }else if(mode === 'edit' && selectedRemorque){
                const res = await service.updateRemorqueRequest(selectedRemorque._id, data);
                setRemorques(prev => prev.map(r => selectedRemorque._id === r._id ? res.data : r))
                
            }
             handleCloseModal();
       }catch(err){
            console.log(err)
       }
      
    }

   useEffect(() => {
        getAllRemorques()
   }, []);


    return(
        <>
            <RemorqueList
                remorques= {remorques}
                onAdd={handleOpenCreate}
                onArchive={handleArchive}
                onEdit={handleOpenEdit}
                onDetails={handleDetails}  
                onFiltrer={handleFiltrer}
            />
            <RemorqueModal 
                isOpen={isModalOpen}
                mode={mode}
                remorque={selectedRemorque}
                onClose={()=> setIsModalOpen(false)}
                onSubmit={handleSubmit}
            />
        </>
    )
}