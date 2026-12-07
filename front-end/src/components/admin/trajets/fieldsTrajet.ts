import type { FormField } from '../../../types/dynamicForm.types';


export const trajetFields: FormField[] = [
    {
        name: 'siteDepart',
        label: 'Site de départ',
        type: 'text',
        required: true
    },
    {
        name: 'siteArrivee',
        label: "Site d'arrivée",
        type: 'text',
        required: true
    },
    {
        name: 'marchandise',
        label: 'Marchandise',
        type: 'text',
        required: true
    },
    {
        name: 'dateDepartPrevu',
        label: 'Date de départ prévue',
        type: 'date',
        required: true
    },
    {
        name: 'dateArriveePrevue',
        label: "Date d'arrivée prévue",
        type: 'date',
        required: true
    },
    {
        name: 'statut',
        label: 'Statut',
        type: 'select',
        required: true,
        options: [
            { value: 'à faire', label: 'À faire' },
            { value: 'en cours', label: 'En cours' },
            { value: 'terminé', label: 'Terminé' }
        ]
    }
];