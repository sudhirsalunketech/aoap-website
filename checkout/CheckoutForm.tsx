'use client';

import arrow from "@/components/common/Icons/arrow_forward.svg";
import InputField from '@/components/common/InputField';
import ToggleButton from '@/components/common/ToggleButton';
import styles from '@/styles/Checkout.module.css';
import Image from "next/image";
import React from 'react';
import { addressDetails, personalDetails } from '../data/checkoutFormConfig';

// 1. Import RHF and Zod dependencies
import CTAButton from '@/components/common/CTAButton';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { CheckoutFormValues, checkoutSchema } from '../data/checkoutSchema';

const CheckoutForm: React.FC = () => {
    // 2. Initialize React Hook Form with Zod resolver
    const { 
        register, 
        handleSubmit, 
        formState: { errors, isValid } 
    } = useForm<CheckoutFormValues>({
        resolver: zodResolver(checkoutSchema),
        mode: 'onBlur', // Validate when user leaves a field
        defaultValues: {
            // Include all keys from your Zod schema to prevent RHF warnings
            firstName: '', lastName: '', email: '', phone: '', address1: '', 
            address2: '', city: '', stateProvince: '', postalCode: '', country: '', 
            // dob: '' // Assuming DOB is in the schema
        }
    });

    // 3. Update handleSubmit function to receive validated data
    const onSubmit = (data: CheckoutFormValues) => {
        console.log('✅ Form Data is Valid and ready for submission:', data);
        // Navigate or submit data to a server action/API endpoint here
    };

    return (
        <div className={styles.card}>
            {/* Checkout Steps (unchanged) */}
            <div className={styles.steps}>
                <div className={`${styles.step} ${styles.stepActive}`}>
                    <span className={styles.stepNumber}>1</span>
                    Your Information
                </div>
                <div className={`${styles.step} ${styles.stepInactive}`}>
                    <span className={styles.stepNumber}>2</span>
                    Payment Details
                </div>
            </div>

            <div className={styles.formSectionHeader}>Your Information</div>
            
            <ToggleButton />

            <p className="text-sm" style={{ color: 'var(--text-gray)', marginBottom: '25px' }}>
                Fill your details in the form below
            </p>

            {/* 4. Use RHF's handleSubmit to wrap the form submission */}
            <form onSubmit={handleSubmit(onSubmit)}>
                {/* Personal Details Section */}
                <div className={styles.formSectionHeader}>Personal Details</div>
                <div className={`${styles.formGrid} ${styles.cols3}`}>
                    {personalDetails.map(field => (
                        // 5. Pass RHF register and errors to InputField
                        <InputField 
                            key={field.id} 
                            field={field} 
                            register={register}
                            error={errors}
                        />
                    ))}
                </div>

                {/* Address Details Section */}
                <div className={styles.formSectionHeader} style={{ marginTop: '30px' }}>Address Details</div>
                <div className={`${styles.formGrid} ${styles.cols3}`}>
                    {addressDetails.map(field => (
                         // 5. Pass RHF register and errors to InputField
                        <InputField 
                            key={field.id} 
                            field={field} 
                            register={register}
                            error={errors}
                        />
                    ))}
                </div>

                {/* Button is disabled if the form is invalid */}
                    <CTAButton 
                        text="Save and Proceed"
                        isMobile={false}
                    className={styles.saveButton}
                    style={{ opacity: isValid ? 1 : 0.6 }}
                        // --- FUNCTIONAL PROPS ---
                        onClick={handleSubmit(onSubmit)}
                        icon={<Image src={arrow} alt="arrow" width={16} height={16} unoptimized />}
                    />  
            </form>
        </div>
    );
};

export default CheckoutForm;
