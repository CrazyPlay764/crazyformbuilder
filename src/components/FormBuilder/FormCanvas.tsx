import { useLanguage } from '@/i18n/Language';
import RatingField from './RatingField';
import { motion } from 'framer-motion';
import FormBackgroundEffect from '@/components/forms/FormBackgroundEffect';
import { resolveAnimations, fieldVariants, type FormAnimationSettings } from '@/lib/formAnimations';
import { FormField } from '@/types/form';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { Trash2, GripVertical, Settings, ChevronUp, ChevronDown, Image } from 'lucide-react';

interface FormCanvasProps {
  fields: FormField[];
  formSettings: {
    backgroundColor: string;
    fontFamily: string;
    primaryColor: string;
    logoUrl?: string;
    animations?: FormAnimationSettings;
    gradientDirection?: string;
    gradientEndColor?: string;
  };
  onDrop: (e: React.DragEvent) => void;
  onDragOver: (e: React.DragEvent) => void;
  onDeleteField: (id: string) => void;
  onSelectField: (field: FormField) => void;
  selectedFieldId: string | null;
  onReorderFields: (dragIndex: number, dropIndex: number) => void;
  previewDevice?: 'desktop' | 'tablet' | 'mobile';
}

const getGradientStyle = (direction: string, startColor: string, endColor: string): string => {
  const directionMap: Record<string, string> = {
    'to-b': 'to bottom',
    'to-t': 'to top',
    'to-r': 'to right',
    'to-l': 'to left',
    'to-br': 'to bottom right',
    'to-bl': 'to bottom left',
    'to-tr': 'to top right',
    'to-tl': 'to top left',
  };
  const cssDirection = directionMap[direction] || 'to bottom';
  return `linear-gradient(${cssDirection}, ${startColor}, ${endColor})`;
};

const FormCanvas = ({
  fields,
  formSettings,
  onDrop,
  onDragOver,
  onDeleteField,
  onSelectField,
  selectedFieldId,
  onReorderFields,
  previewDevice = 'desktop',
}: FormCanvasProps) => {
  const { t, language } = useLanguage();
  const deviceWidths = {
    desktop: 'w-full',
    tablet: 'max-w-[768px]',
    mobile: 'max-w-[375px]',
  };

  const hasGradient = formSettings.gradientDirection && formSettings.gradientDirection !== 'none';
  const backgroundStyle = hasGradient
    ? { background: getGradientStyle(formSettings.gradientDirection || 'to-b', formSettings.backgroundColor, formSettings.gradientEndColor || '#4a1d96') }
    : { backgroundColor: formSettings.backgroundColor };

  const handleFieldDragStart = (e: React.DragEvent, index: number, isGripHandle: boolean) => {
    if (!isGripHandle) {
      e.preventDefault();
      return;
    }
    e.dataTransfer.setData('fieldIndex', index.toString());
  };

  const handleFieldDrop = (e: React.DragEvent, dropIndex: number) => {
    e.preventDefault();
    const dragIndex = e.dataTransfer.getData('fieldIndex');
    if (dragIndex) {
      onReorderFields(parseInt(dragIndex), dropIndex);
    }
  };

  const moveUp = (index: number) => {
    if (index > 0) onReorderFields(index, index - 1);
  };

  const moveDown = (index: number) => {
    if (index < fields.length - 1) onReorderFields(index, index + 1);
  };

  const renderField = (field: FormField) => {
    const baseInputClass = "bg-background/30 border-border/50 focus:border-primary";
    
    switch (field.type) {
      case 'rating':
        return <RatingField settings={field.settings} label={field.label} disabled />;
      case 'text':
      case 'email':
      case 'number':
        return (
          <Input
            type={field.type}
            placeholder={field.placeholder || `${t('Enter')} ${field.label}`}
            className={baseInputClass}
            disabled
          />
        );
      case 'textarea':
        return (
          <Textarea
            placeholder={field.placeholder || `Enter ${field.label.toLowerCase()}`}
            className={baseInputClass}
            disabled
          />
        );
      case 'checkbox':
        return (
          <div className="flex items-center gap-2">
            <Checkbox disabled />
            <span className="text-sm text-foreground">{field.placeholder || t("Check this option")}</span>
          </div>
        );
      case 'date':
        return (
          <Input type="date" className={baseInputClass} disabled />
        );
      case 'file':
        return (
          <div className="border-2 border-dashed border-border/50 rounded-lg p-6 text-center">
            <p className="text-muted-foreground text-sm">{t("Drop files here or click to upload")}</p>
          </div>
        );
      case 'image':
        return (
          <div className="border-2 border-dashed border-border/50 rounded-lg p-6 text-center">
            <Image className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
            <p className="text-muted-foreground text-sm">{t("תמונה - קישור URL או העלאת קובץ")}</p>
          </div>
        );
      case 'dropdown':
        return (
          <select className={`w-full p-2 rounded-md ${baseInputClass}`} disabled>
            <option>{t("Select an option")}</option>
            {(Array.isArray(field.options) ? field.options : []).map((opt, i) => (
              <option key={i}>{String(opt)}</option>
            ))}
          </select>
        );
      case 'radio':
        return (
          <div className="space-y-2">
            {(Array.isArray(field.options) ? field.options : ['Option 1', 'Option 2']).map((opt, i) => (
              <div key={i} className="flex items-center gap-2">
                <input type="radio" name={field.id} disabled />
                <span className="text-sm text-foreground">{String(opt)}</span>
              </div>
            ))}
          </div>
        );
      case 'multiplechoice':
        return (
          <div className="space-y-2">
            {(Array.isArray(field.options) ? field.options : ['Option 1', 'Option 2', 'Option 3']).map((opt, i) => (
              <div key={i} className="flex items-center gap-2">
                <Checkbox disabled />
                <span className="text-sm text-foreground">{String(opt)}</span>
              </div>
            ))}
          </div>
        );
      case 'section':
        return null;
      default:
        return <Input className={baseInputClass} disabled />;
    }
  };

  const ReorderButtons = ({ index }: { index: number }) => (
    <div className="flex flex-col gap-0.5">
      <Button
        variant="ghost"
        size="icon"
        className="h-6 w-6 p-0"
        disabled={index === 0}
        onClick={(e) => {
          e.stopPropagation();
          moveUp(index);
        }}
      >
        <ChevronUp className="w-4 h-4" />
      </Button>
      <Button
        variant="ghost"
        size="icon"
        className="h-6 w-6 p-0"
        disabled={index === fields.length - 1}
        onClick={(e) => {
          e.stopPropagation();
          moveDown(index);
        }}
      >
        <ChevronDown className="w-4 h-4" />
      </Button>
    </div>
  );

  return (
    <div className="flex-1 flex justify-center">
      <div
        className={`${deviceWidths[previewDevice]} rounded-xl p-6 min-h-[600px] transition-all duration-300 relative overflow-hidden`}
        style={{ 
          ...backgroundStyle,
          fontFamily: formSettings.fontFamily
        }}
        onDrop={onDrop}
        onDragOver={onDragOver}
      >
      <FormBackgroundEffect contained type={resolveAnimations(formSettings.animations).background} speed={resolveAnimations(formSettings.animations).speed} color={formSettings.primaryColor} />
      {formSettings.logoUrl && (
        <div className="mb-6 flex justify-center">
          <img 
            src={formSettings.logoUrl} 
            alt={t("Form logo")} 
            className="max-h-20 object-contain"
          />
        </div>
      )}
      {fields.length === 0 ? (
        <div className="h-full flex items-center justify-center border-2 border-dashed border-border/30 rounded-lg min-h-[400px]">
          <p className="text-muted-foreground font-inter">{t("Drag and drop fields here")}</p>
        </div>
      ) : (
        <div className="space-y-4 relative z-[2]" dir="rtl">
          {fields.map((field, index) => (
            <motion.div
              key={`${field.id}-${resolveAnimations(formSettings.animations).field}-${resolveAnimations(formSettings.animations).speed}`}
              custom={index}
              initial="hidden"
              animate="show"
              variants={fieldVariants(resolveAnimations(formSettings.animations).field, resolveAnimations(formSettings.animations).speed)}
              draggable={false}
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => handleFieldDrop(e, index)}
              onClick={() => onSelectField(field)}
              className={`${
                field.type === 'section' 
                  ? 'py-2' 
                  : 'p-4 rounded-lg border bg-background/20'
              } transition-all duration-200 cursor-pointer ${
                selectedFieldId === field.id
                  ? field.type === 'section' ? 'bg-primary/10' : 'border-primary bg-primary/5'
                  : field.type === 'section' ? '' : 'border-border/30 hover:border-border/50'
              }`}
            >
              {field.type === "section" ? (
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-1">
                    <ReorderButtons index={index} />
                    <div
                      draggable
                      onDragStart={(e) => handleFieldDragStart(e, index, true)}
                      className="cursor-grab touch-none flex-shrink-0 hidden md:block"
                    >
                      <GripVertical className="w-4 h-4 text-muted-foreground" />
                    </div>
                  </div>
                  <div className="flex-1 border-b-2 border-primary/50 pb-2">
                    <h3 className="text-lg font-orbitron font-bold text-foreground text-right">
                      {field.label}
                    </h3>
                    {field.placeholder && (
                      <p className="text-sm text-muted-foreground mt-1 text-right">{field.placeholder}</p>
                    )}
                  </div>
                  <div className="flex gap-1 flex-shrink-0">
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8"
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectField(field);
                      }}
                    >
                      <Settings className="w-4 h-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8"
                      onClick={(e) => {
                        e.stopPropagation();
                        onDeleteField(field.id);
                      }}
                    >
                      <Trash2 className="w-4 h-4 text-destructive" />
                    </Button>
                  </div>
                </div>
              ) : (
                <>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <ReorderButtons index={index} />
                      <div
                        draggable
                        onDragStart={(e) => handleFieldDragStart(e, index, true)}
                        className="cursor-grab touch-none hidden md:block"
                      >
                        <GripVertical className="w-4 h-4 text-muted-foreground" />
                      </div>
                      <label className="text-sm font-medium text-foreground">
                        {field.label}
                        {field.required && <span className="text-destructive ml-1">*</span>}
                      </label>
                    </div>
                    <div className="flex gap-1">
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8"
                        onClick={(e) => {
                          e.stopPropagation();
                          onSelectField(field);
                        }}
                      >
                        <Settings className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8"
                        onClick={(e) => {
                          e.stopPropagation();
                          onDeleteField(field.id);
                        }}
                      >
                        <Trash2 className="w-4 h-4 text-destructive" />
                      </Button>
                    </div>
                  </div>
                  {renderField(field)}
                </>
              )}
            </motion.div>
          ))}
        </div>
      )}
      </div>
    </div>
  );
};

export default FormCanvas;
