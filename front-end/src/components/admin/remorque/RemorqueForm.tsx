
import { useState } from 'react';
import type { RemorqueFormProps } from '../../../types/remorque.types';
import './style/RemorqueForm.css';

export default function RemorqueForm({
    mode,
    onSubmit,
    remorque,
    onCancel
}: RemorqueFormProps) {

    const [formData, setFormData] = useState({
        immatriculation: remorque?.immatriculation ?? '',
        type: remorque?.type ?? '',
        kilometrage: remorque?.kilometrage ?? 0,
        etat: remorque?.etat ?? 'disponible'
    });

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        onSubmit(formData);
    };

    return (
        <form onSubmit={handleSubmit}>

            <div className="row g-3">

                {/* Immatriculation */}
                <div className="col-md-6">
                    <label htmlFor="immatriculation" className="form-label">
                        Immatriculation <span className="text-danger">*</span>
                    </label>

                    <input
                        type="text"
                        id="immatriculation"
                        className="form-control remorque-input"
                        value={formData.immatriculation}
                        onChange={(e) => setFormData({
                            ...formData,
                            immatriculation: e.target.value
                        })}
                        placeholder="Ex: 12345-A-6"
                        required
                    />
                </div>

                {/* Type */}
                <div className="col-md-6">
                    <label htmlFor="type" className="form-label">
                        Type de remorque <span className="text-danger">*</span>
                    </label>

                    <input
                        type="text"
                        id="type"
                        className="form-control remorque-input"
                        value={formData.type}
                        onChange={(e) => setFormData({
                            ...formData,
                            type: e.target.value
                        })}
                        placeholder="Ex: Remorque frigorifique"
                        required
                    />
                </div>

                {/* Kilométrage */}
                <div className="col-md-6">
                    <label htmlFor="kilometrage" className="form-label">
                        Kilométrage (km)
                    </label>

                    <input
                        type="number"
                        id="kilometrage"
                        className="form-control remorque-input"
                        min="0"
                        value={formData.kilometrage}
                        onChange={(e) => setFormData({
                            ...formData,
                            kilometrage: Number(e.target.value)
                        })}
                    />
                </div>

                {/* État */}
                <div className="col-md-6">
                    <label htmlFor="etat" className="form-label">
                        État
                    </label>

                    <select
                        id="etat"
                        className="form-select remorque-input"
                        value={formData.etat}
                        onChange={(e) => setFormData({
                            ...formData,
                            etat: e.target.value as 'disponible' | 'maintenance'
                        })}
                    >
                        <option value="disponible">Disponible</option>
                        <option value="maintenance">En maintenance</option>
                    </select>
                </div>

            </div>

            {/* Footer */}
            <div className="remorque-form-footer">

                <button
                    type="button"
                    className="btn btn-light border"
                    onClick={onCancel}
                >
                    Annuler
                </button>

                <button
                    type="submit"
                    className="btn btn-primary remorque-submit-btn"
                >
                    {mode === 'create'
                        ? 'Ajouter la remorque'
                        : 'Enregistrer les modifications'}
                </button>

            </div>

        </form>
    );
}
