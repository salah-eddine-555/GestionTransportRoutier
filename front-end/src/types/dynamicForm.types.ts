
export type FieldType =
    | 'text'
    | 'number'
    | 'email'
    | 'password'
    | 'date'
    | 'select'
    | 'textarea';


 export type  FormField =  {
        name: string;
        label: string;
        type: FieldType;
        placeholder?: string;
        required?: boolean;
        options?: {
            label: string;
            value: string;
        }[];
}

export type DynamicFormProps = {
    title: string;
    fields: FormField[];
    initialValues?: Record<string, unknown>;
    onSubmit: (data: Record<string, unknown>) => void;

    submitLabel?: string;
}