import { useSelector } from "react-redux";

export default function TrajetDetails() {

    const selectTrajets = useSelector(
        (state: any) => state.trajetSlice
    );

    // console.log('details ', selectTrajets);
    return (
        <div>
            <h2>Details</h2>

            {selectTrajets.map((p: any) => (
                <div key={p._id}>
                    <h3>{p.marchandise}</h3>
                    <p>Statut : {p.statut}</p>
                    <p>Date départ : {p.dateDepartPrevu}</p>
                </div>
            ))}
        </div>
    );
}