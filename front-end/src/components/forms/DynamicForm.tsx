import {useState, useEffect} from 'react';
import type {DynamicFormProps} from '../../types/dynamicForm.types';

export default function DynamicForm({title, fields, initialValues, onSubmit, submitLabel }: DynamicFormProps){

    const [formData, setFormData] = useState<Record <string , unknown>>(
        initialValues || {}
    );

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const  { name, value} = e.target;

        setFormData(prev => ({
            ...prev,
            [name]: value
        }))
    }

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        // console.log(formData);
        onSubmit(formData);
    }
    useEffect(() => { 
        setFormData(initialValues || {});
    }, [initialValues])


    return (
        <div>
            <h2>{title}</h2>
            <form  onSubmit={handleSubmit}>
                {fields.map(f => (
                    <div key={f.name} className="mb-3">
                        <label className="form-label">{f.label}</label>
                             {(() => {
                            switch (f.type) {

                                case 'text':
                                case 'number':
                                case 'email':
                                case 'password':
                                case 'date':
                                    return (
                                        <input
                                            type={f.type}
                                            name={f.name}
                                            onChange={handleChange}
                                            value={String(formData[f.name] ?? '')}
                                            placeholder={f.placeholder}
                                            required={f.required}
                                            className="form-control"
                                        />
                                    );

                                case 'select':
                                    return (
                                        <select
                                            name={f.name}
                                            required={f.required}
                                            onChange={handleChange}
                                            value={String(formData[f.name] ?? '')}
                                            className="form-select"
                                        >
                                            {f.options?.map(option => (
                                                <option
                                                    key={option.value}
                                                    value={option.value}
                                                >
                                                    {option.label}
                                                </option>
                                            ))}
                                        </select>
                                    );

                                case 'textarea':
                                    return (
                                        <textarea
                                            name={f.name}
                                            onChange={handleChange}
                                            value={String(formData[f.name] ?? '')}
                                            placeholder={f.placeholder}
                                            required={f.required}
                                            className="form-control"
                                        />
                                    );

                                default:
                                    return null;
                            }
                        })()}
                    </div>
                ))}

                <button type="submit" className="btn btn-primary">
                    {submitLabel ?? "Enregistrer"}
                </button>
            </form>
        </div>
    )
}