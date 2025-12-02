'use client';

import styles from '@/styles/Checkout.module.css';
import React from 'react';
import { FormField } from '../../../data/checkoutFormConfig';
import { CalendarIcon } from './Icons';
// Import RHF and Zod types
import { FieldErrors, UseFormRegister } from 'react-hook-form';
import { CheckoutFormValues } from '../../../data/checkoutSchema';

interface InputFieldProps {
    field: FormField;
    register: UseFormRegister<CheckoutFormValues>; // RHF register function
    error: FieldErrors<CheckoutFormValues> | undefined; // RHF error object
}

const InputField: React.FC<InputFieldProps> = ({ field, register, error }) => {
    // Determine the column span class
    const colClass = field.colSpan ? (field.colSpan === 3 ? styles.colSpan3 : '') : '';
    const isSelect = field.type === 'select';
    const isDate = field.type === 'date';
    const FieldIcon = isDate ? CalendarIcon : undefined;
    // RHF field name mapping: Maps the generic ID from config to the specific key in the Zod schema
    const fieldNameMap: { [key: string]: keyof CheckoutFormValues } = {
        firstName: 'firstName', lastName: 'lastName', phone: 'phone', email: 'email',
        address1: 'address1', address2: 'address2', zip: 'postalCode', city: 'city', 
        state: 'stateProvince', country: 'country', dob: 'dob', // Ensure 'dob' is in your Zod schema
    };

    const name = fieldNameMap[field.id];
    // Check for an error corresponding to this field's name
    const fieldError = error && name ? error[name as keyof FieldErrors<CheckoutFormValues>] : undefined;
    
    // Determine input type for RHF
    const inputType = field.type === 'date' ? 'text' : field.type;

    return (
        <div className={`${styles.formGroup} ${colClass}`}>
            <label htmlFor={field.id} className={`${styles.formLabel} ${field.required ? styles.required : ''}`}>
                {field.label}
            </label>
            <div style={{ position: 'relative' }}>
                {isSelect ? (
                    <select
                        id={field.id}
                        className={styles.formSelect}
                        required={field.required}
                        defaultValue=""
                        {...(name && register(name))} // Apply RHF registration
                        style={{
                            borderColor: fieldError ? '#f00' : 'var(--border-color)',
                        }}
                    >
                        <option value="" disabled>Select {field.label}</option>
                        {field.options?.map(option => (
                            <option key={option} value={option}>{option}</option>
                        ))}
                    </select>
                ) : (
                    <input
                        id={field.id}
                        type={inputType}
                        placeholder={field.placeholder}
                        className={styles.formInput}
                        required={field.required}
                        {...(name && register(name))} // Apply RHF registration
                        style={{
                            borderColor: fieldError ? '#f00' : 'var(--border-color)', // Highlight field on error
                        }}
                    />
                )}
                {FieldIcon && (
                    <span style={{ position: 'absolute', right: '10px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-light-gray)' }}>
                        <CalendarIcon style={{ width: '16px', height: '16px' }} />
                    </span>
                )}
            </div>
            {/* Display Zod validation error */}
            {fieldError && (
                <p className="text-xs" style={{ color: '#f00', marginTop: '5px' }}>
                    {fieldError.message as string}
                </p>
            )}
        </div>
    );
};

export default InputField;
