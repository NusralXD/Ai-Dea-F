// Fix: This file was created to provide the main form component with AI features.
import React, { useState, useEffect } from 'react';
import { GoogleGenAI, Type } from '@google/genai';
import { Tool } from '../types';
import { useLanguage } from '../contexts/LanguageContext';
import { EMPTY_TOOL, CATEGORIES, PROJECT_STATUSES } from '../constants';
import { SparklesIcon } from './icons/SparklesIcon';
import { ImageIcon } from './icons/ImageIcon';

interface ToolFormProps {
  onSubmit: (toolData: Omit<Tool, 'id'>) => void;
  onUpdate: (tool: Tool) => void;
  onCancel: () => void;
  onSaveAsNew: (toolData: Omit<Tool, 'id'>) => void;
  editingTool: Tool | null;
  setLivePreviewTool: React.Dispatch<React.SetStateAction<Partial<Tool>>>;
}

type FormErrors = Partial<Record<keyof Pick<Tool, 'namaUmum' | 'namaBrand'>, string>>;

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });

const responseSchema = {
    type: Type.OBJECT,
    properties: {
        latarBelakang: { type: Type.STRING },
        fungsiTujuan: { type: Type.STRING },
        fiturUtama: { type: Type.STRING },
        fiturPendukung: { type: Type.STRING },
        targetUser: { type: Type.STRING },
        benefit: { type: Type.STRING },
        teknologi: { type: Type.STRING },
        monetisasi: { type: Type.STRING },
        branding: { type: Type.STRING },
        catatan: { type: Type.STRING },
    },
    required: [
        'latarBelakang', 'fungsiTujuan', 'fiturUtama', 'fiturPendukung', 'targetUser',
        'benefit', 'teknologi', 'monetisasi', 'branding', 'catatan'
    ]
};

const FormField: React.FC<{
  id: keyof Tool;
  label: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => void;
  placeholder?: string;
  isTextArea?: boolean;
  isSelect?: boolean;
  options?: string[];
  error?: string;
  type?: string;
}> = ({ id, label, value, onChange, placeholder, isTextArea = false, isSelect = false, options = [], error, type = 'text' }) => {
    const baseClasses = "w-full px-3 py-2 text-sm text-slate-900 dark:text-slate-100 bg-white dark:bg-slate-800 rounded-md shadow-sm transition-colors";
    const borderClasses = error 
        ? "border-red-500 focus:border-red-500 focus:ring-red-500" 
        : "border-slate-300 dark:border-slate-700 focus:outline-none focus:ring-brand-primary-500 focus:border-brand-primary-500";

    return (
        <div>
            <label htmlFor={id} className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
            {label}
            </label>
            {isTextArea ? (
            <textarea
                id={id}
                name={id}
                rows={4}
                value={value}
                onChange={onChange}
                placeholder={placeholder}
                className={`${baseClasses} ${borderClasses}`}
                aria-invalid={!!error}
                aria-describedby={error ? `${id}-error` : undefined}
            />
            ) : isSelect ? (
            <select
                id={id}
                name={id}
                value={value}
                onChange={onChange}
                className={`${baseClasses} ${borderClasses}`}
            >
                {options.map(option => <option key={option} value={option}>{option}</option>)}
            </select>
            ) : (
            <input
                type={type}
                id={id}
                name={id}
                value={value}
                onChange={onChange}
                placeholder={placeholder}
                className={`${baseClasses} ${borderClasses}`}
                aria-invalid={!!error}
                aria-describedby={error ? `${id}-error` : undefined}
            />
            )}
            {error && <p id={`${id}-error`} className="mt-1 text-xs text-red-600 dark:text-red-400">{error}</p>}
        </div>
    );
};


export const ToolForm: React.FC<ToolFormProps> = ({ onSubmit, onUpdate, onCancel, onSaveAsNew, editingTool, setLivePreviewTool }) => {
  const { t } = useLanguage();
  const [formData, setFormData] = useState<Omit<Tool, 'id'>>(EMPTY_TOOL);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isGeneratingImage, setIsGeneratingImage] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});

  useEffect(() => {
    if (editingTool) {
      setFormData(editingTool);
    } else {
      setFormData(EMPTY_TOOL);
    }
    setErrors({}); // Clear errors when tool changes
  }, [editingTool]);

  useEffect(() => {
    if (editingTool) {
      setLivePreviewTool(editingTool);
    }
  }, [editingTool, setLivePreviewTool]);
  
  useEffect(() => {
    setLivePreviewTool(formData);
  }, [formData, setLivePreviewTool]);

  const validate = (): boolean => {
    const newErrors: FormErrors = {};
    if (!formData.namaUmum.trim()) {
        newErrors.namaUmum = t('errorNamaUmumRequired');
    }
    if (!formData.namaBrand.trim()) {
        newErrors.namaBrand = t('errorNamaBrandRequired');
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
        setErrors(prev => ({...prev, [name]: undefined}));
    }
  };

  const handleGenerate = async () => {
    if (!validate()) return;
    setIsGenerating(true);
    try {
        const prompt = `Buatkan kerangka konsep produk digital.
        Nama Umum: ${formData.namaUmum}
        Nama Brand: ${formData.namaBrand}
        Kategori: ${formData.category}
        
        Berikan jawaban dalam format JSON dengan detail untuk setiap bagian berikut: latarBelakang, fungsiTujuan, fiturUtama, fiturPendukung, targetUser, benefit, teknologi, monetisasi, branding, dan catatan.`;

        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: responseSchema
            }
        });
        
        const resultText = response.text;
        
        const parsedResult = JSON.parse(resultText);
        setFormData(prev => ({...prev, ...parsedResult}));

    } catch (error) {
        console.error("Error generating content:", error);
        alert("Failed to generate content. Please check the console for details.");
    } finally {
        setIsGenerating(false);
    }
  };

  const handleGenerateImage = async () => {
    if (!validate()) return;
    setIsGeneratingImage(true);
    try {
      const prompt = t('imageGenerationPrompt')
        .replace('[namaBrand]', formData.namaBrand)
        .replace('[namaUmum]', formData.namaUmum);
      
      const response = await ai.models.generateImages({
        model: 'imagen-4.0-generate-001',
        prompt: prompt,
        config: {
          numberOfImages: 1,
          outputMimeType: 'image/jpeg',
          aspectRatio: '1:1',
        }
      });

      if (response.generatedImages && response.generatedImages.length > 0) {
        const base64ImageBytes = response.generatedImages[0].image.imageBytes;
        const imageUrl = `data:image/jpeg;base64,${base64ImageBytes}`;
        setFormData(prev => ({ ...prev, generatedImage: imageUrl }));
      }
    } catch (error) {
      console.error("Error generating image:", error);
      alert("Failed to generate image. Please check console for details.");
    } finally {
      setIsGeneratingImage(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
        if (editingTool) {
            onUpdate({ ...formData, id: editingTool.id });
        } else {
            onSubmit(formData);
        }
    }
  };
  
  const handleSaveAsNew = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
     if (validate()) {
        onSaveAsNew(formData);
    }
  };

  const formFields: { id: keyof Tool; labelKey: string; isTextArea?: boolean }[] = [
    { id: 'latarBelakang', labelKey: 'latarBelakang', isTextArea: true },
    { id: 'fungsiTujuan', labelKey: 'fungsiTujuan', isTextArea: true },
    { id: 'fiturUtama', labelKey: 'fiturUtama', isTextArea: true },
    { id: 'fiturPendukung', labelKey: 'fiturPendukung', isTextArea: true },
    { id: 'targetUser', labelKey: 'targetUser', isTextArea: true },
    { id: 'benefit', labelKey: 'benefit', isTextArea: true },
    { id: 'teknologi', labelKey: 'teknologi', isTextArea: true },
    { id: 'monetisasi', labelKey: 'monetisasi', isTextArea: true },
    { id: 'branding', labelKey: 'branding', isTextArea: true },
    { id: 'catatan', labelKey: 'catatan', isTextArea: true },
  ];

  return (
    <div className="bg-white dark:bg-slate-900 rounded-xl shadow-lg border border-slate-200 dark:border-slate-800 h-full flex flex-col">
       <div className="px-6 py-3 border-b border-slate-200 dark:border-slate-800">
          <h2 className="text-base font-bold text-slate-800 dark:text-slate-100 tracking-wide">
            {editingTool ? t('formTitleEdit') : t('formTitleAdd')}
          </h2>
        </div>
      <form onSubmit={handleSubmit} className="p-6 flex-grow overflow-y-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4 mb-4">
          <FormField
            id="namaUmum"
            label={t('namaUmum')}
            value={formData.namaUmum}
            onChange={handleChange}
            placeholder={t('commonNamePlaceholder')}
            error={errors.namaUmum}
          />
          <FormField
            id="namaBrand"
            label={t('namaBrand')}
            value={formData.namaBrand}
            onChange={handleChange}
            placeholder={t('brandNamePlaceholder')}
            error={errors.namaBrand}
          />
           <div className="md:col-span-2">
                <FormField
                    id="category"
                    label={t('category')}
                    value={formData.category}
                    onChange={handleChange}
                    isSelect={true}
                    options={CATEGORIES}
                />
            </div>
        </div>
        
        <div className="md:col-span-2 mt-4 pt-4 border-t border-slate-200 dark:border-slate-800">
            <h3 className="text-base font-semibold text-slate-700 dark:text-slate-200 mb-2">{t('projectManagement')}</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-x-6 gap-y-4">
                <div>
                    <label htmlFor="projectStatus" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">{t('projectStatus')}</label>
                    <select
                        id="projectStatus"
                        name="projectStatus"
                        value={formData.projectStatus}
                        onChange={handleChange}
                        className="w-full px-3 py-2 text-sm text-slate-900 dark:text-slate-100 bg-white dark:bg-slate-800 rounded-md shadow-sm transition-colors border border-slate-300 dark:border-slate-700 focus:outline-none focus:ring-brand-primary-500 focus:border-brand-primary-500"
                    >
                        {PROJECT_STATUSES.map(status => (
                            <option key={status} value={status}>{t(status.toLowerCase() as any)}</option>
                        ))}
                    </select>
                </div>
                <FormField
                    id="estimatedLaunchDate"
                    label={t('estimatedLaunchDate')}
                    value={formData.estimatedLaunchDate || ''}
                    onChange={handleChange}
                    type="date"
                />
                <FormField
                    id="actualLaunchDate"
                    label={t('actualLaunchDate')}
                    value={formData.actualLaunchDate || ''}
                    onChange={handleChange}
                    type="date"
                />
            </div>
        </div>

        <div className="mt-6 pt-4 border-t border-slate-200 dark:border-slate-800">
            <button
              type="button"
              onClick={handleGenerate}
              disabled={isGenerating}
              className="w-full flex items-center justify-center gap-2 px-4 py-2 text-sm font-semibold text-white rounded-md bg-gradient-to-r from-purple-500 to-indigo-600 hover:from-purple-600 hover:to-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 focus:ring-offset-slate-50 dark:focus:ring-offset-slate-900 transition-all duration-200 ease-in-out shadow-sm"
            >
              <SparklesIcon className="w-5 h-5"/>
              {isGenerating ? t('generating') : t('generateWithAI')}
            </button>
        </div>

        <div className="mt-4">
            <button
              type="button"
              onClick={handleGenerateImage}
              disabled={isGeneratingImage}
              className="w-full flex items-center justify-center gap-2 px-4 py-2 text-sm font-semibold text-brand-primary-700 dark:text-brand-primary-300 bg-brand-primary-100 dark:bg-brand-primary-900/50 hover:bg-brand-primary-200 dark:hover:bg-brand-primary-900/80 disabled:opacity-50 disabled:cursor-not-allowed rounded-md focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-primary-500 focus:ring-offset-slate-50 dark:focus:ring-offset-slate-900 transition-colors"
            >
              <ImageIcon className="w-5 h-5"/>
              {isGeneratingImage ? t('generatingImage') : t('generateImage')}
            </button>
        </div>


        <div className="space-y-4 mt-6 pt-4 border-t border-slate-200 dark:border-slate-800">
            {formFields.map(field => (
                <FormField
                    key={field.id}
                    id={field.id}
                    label={t(field.labelKey as any)}
                    value={(formData[field.id as keyof Omit<Tool, 'id'|'generatedImage'|'category'>] as string) || ''}
                    onChange={handleChange}
                    isTextArea={field.isTextArea}
                />
            ))}
        </div>

        <div className="mt-8 flex justify-end gap-3 pt-4 border-t border-slate-200 dark:border-slate-800">
            <button type="button" onClick={onCancel} className="px-4 py-2 text-sm font-semibold text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-md shadow-sm transition-colors">
              {t('cancel')}
            </button>
            {editingTool && (
              <button 
                type="button" 
                onClick={handleSaveAsNew} 
                className="px-4 py-2 text-sm font-semibold text-brand-primary-600 dark:text-brand-primary-300 bg-white dark:bg-slate-800 hover:bg-brand-primary-50 dark:hover:bg-brand-primary-900/40 border border-brand-primary-500 rounded-md shadow-sm transition-colors"
              >
                {t('saveAsNew')}
              </button>
            )}
            <button type="submit" className="px-4 py-2 text-sm font-semibold text-white bg-brand-primary-600 hover:bg-brand-primary-700 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-primary-500 focus:ring-offset-slate-50 dark:focus:ring-offset-slate-900 transition-colors">
              {editingTool ? t('update') : t('save')}
            </button>
        </div>
      </form>
    </div>
  );
};