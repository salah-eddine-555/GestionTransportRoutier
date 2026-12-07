import type { RemorqueModalProps } from '../../../types/remorque.types';
import RemorqueForm from './RemorqueForm';
import './style/remorqueModal.css';

export default function RemorqueModal({
    isOpen,
    mode,
    remorque,
    onClose,
    onSubmit
}: RemorqueModalProps) {

    if (!isOpen) return null;

    return (
        <div className="remorque-modal-overlay">

            <div className="remorque-modal">

                {/* Header */}
                <div className="remorque-modal-header">

                    <div>
                        <h5 className="mb-1">
                            {mode === 'create'
                                ? 'Ajouter une remorque'
                                : 'Modifier une remorque'}
                        </h5>

                        <small>
                            Gestion des informations de la remorque
                        </small>
                    </div>

                    <button
                        type="button"
                        className="btn-close"
                        onClick={onClose}
                        aria-label="Fermer"
                    />
                </div>

                {/* Body */}
                <div className="remorque-modal-body">

                    <RemorqueForm
                        mode={mode}
                        remorque={remorque}
                        onSubmit={onSubmit}
                        onCancel={onClose}
                    />

                </div>

            </div>

        </div>
    );
}