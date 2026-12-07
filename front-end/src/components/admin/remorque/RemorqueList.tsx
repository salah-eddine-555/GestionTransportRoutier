
import type { Remorque } from '../../../types/remorque.types';
import './style/remorqueList.css';
import {
    Eye,
    Pencil,
    Archive,
    Truck,
    Gauge,
    CalendarDays
} from 'lucide-react';

interface RemorqueListProps {
    remorques: Remorque[];
    onAdd : ()=> void;
    onDetails: (id: string) => void;
    onEdit: (remorque: Remorque) => void;
    onArchive: (id: string) => void;
    onFiltrer: (arg: string) => void;
}

export default function RemorqueList({
    remorques,
    onAdd,
    onDetails,
    onEdit,
    onArchive,
    onFiltrer
}: RemorqueListProps) {

    return (
        <div className="remorque-container">

            <div className="remorque-header">
                <div>
                    <h2>Gestion des remorques</h2>
                    <p>Consultez et gérez votre parc de remorques</p>
                
                    <button type="button" className="btn btn-primary mt-50 " onClick={onAdd}>Ajouter remorque</button>
                    <button type="button" className="btn btn-success mt-50" onClick={() => onFiltrer('tous')}>tous</button>
                    <button type="button" className="btn btn-success mt-50" onClick={() => {onFiltrer('disp')}}>disponible</button>
                </div>
                
                <div className="remorque-count">
                    <Truck size={18} />
                    
                    <span>{remorques?.length} Remorques</span>
                    
                </div>
            </div>

            <div className="remorque-table-wrapper">

                <table className="remorque-table">

                    <thead>
                        <tr>
                            <th>IMMATRICULATION</th>
                            <th>TYPE</th>
                            <th>KILOMÉTRAGE</th>
                            <th>ÉTAT</th>
                            <th>DATE DE CRÉATION</th>
                            <th className="actions-column">ACTIONS</th>
                        </tr>
                    </thead>

                    <tbody>

                        {remorques?.length > 0 ? (

                            remorques.map((remorque) => (

                                <tr key={remorque._id}>

                                    <td>
                                        <div className="registration">
                                            <Truck size={18} />
                                            <strong>
                                                {remorque.immatriculation}
                                            </strong>
                                        </div>
                                    </td>

                                    <td>{remorque.type}</td>

                                    <td>
                                        <div className="kilometrage">
                                            <Gauge size={16} />
                                            {remorque.kilometrage.toLocaleString('fr-FR')} km
                                        </div>
                                    </td>

                                    <td>
                                        <span
                                            className={`status-badge ${
                                                remorque.etat === 'disponible'
                                                    ? 'status-available'
                                                    : 'status-maintenance'
                                            }`}
                                        >
                                            {remorque.etat === 'disponible'
                                                ? 'Disponible'
                                                : 'En maintenance'}
                                        </span>
                                    </td>

                                    <td>
                                        <div className="creation-date">
                                            <CalendarDays size={16} />
                                            {new Date(remorque.createdAt).toLocaleDateString('fr-FR')}
                                        </div>
                                    </td>

                                    <td>
                                        <div className="action-buttons">

                                            <button
                                                type="button"
                                                className="action-btn details-btn"
                                                title="Consulter les détails"
                                                aria-label="Consulter les détails"
                                                onClick={() => onDetails(remorque._id)}
                                            >
                                                <Eye size={17} />
                                            </button>

                                            <button
                                                type="button"
                                                className="action-btn edit-btn"
                                                title="Modifier"
                                                aria-label="Modifier"
                                                onClick={() => onEdit(remorque)}
                                            >
                                                <Pencil size={17} />
                                            </button>

                                           <button
                                                type="button"
                                                className="action-btn archive-btn"
                                                title="Archiver cette remorque"
                                                aria-label={`Archiver la remorque ${remorque.immatriculation}`}
                                                onClick={() => onArchive(remorque._id)}
                                            >
                                                <Archive size={17} />
                                            </button>

                                        </div>
                                    </td>

                                </tr>

                            ))

                        ) : (

                            <tr>
                                <td colSpan={6} className="empty-state">
                                    <Truck size={35} />
                                    <p>Aucune remorque trouvée</p>
                                </td>
                            </tr>

                        )}

                    </tbody>

                </table>

            </div>

        </div>
    );
}
