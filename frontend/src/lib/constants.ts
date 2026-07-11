export const VAL_ACCURACY = 86.39
export const MODEL_VERSION = 'v1.0.0'

export const RISK_STYLES: Record<string, { label: string; className: string; dot: string }> = {
  Benign: {
    label: 'Benign',
    className: 'text-teal-600 bg-teal-500/10 border-teal-500/30',
    dot: 'bg-teal-500',
  },
  'Pre-malignant': {
    label: 'Pre-malignant',
    className: 'text-amber-600 bg-amber-500/10 border-amber-500/30',
    dot: 'bg-amber-500',
  },
  Malignant: {
    label: 'Malignant',
    className: 'text-rose-600 bg-rose-500/10 border-rose-500/30',
    dot: 'bg-rose-500',
  },
  Unknown: {
    label: 'Unknown',
    className: 'text-slate-500 bg-slate-500/10 border-slate-500/30',
    dot: 'bg-slate-400',
  },
}

export interface DiseaseMeta {
  code: string
  name: string
  risk: string
  description: string
}

export const CLASSES: DiseaseMeta[] = [
  {
    code: 'akiec',
    name: 'Actinic Keratoses / Bowen’s Disease',
    risk: 'Pre-malignant',
    description:
      'Sun-induced pre-cancerous scaly patches that can progress to squamous cell carcinoma.',
  },
  {
    code: 'bcc',
    name: 'Basal Cell Carcinoma',
    risk: 'Malignant',
    description: 'The most common skin cancer; grows locally and rarely spreads.',
  },
  {
    code: 'bkl',
    name: 'Benign Keratosis-like Lesions',
    risk: 'Benign',
    description: 'Non-cancerous growths such as seborrheic keratoses and solar lentigines.',
  },
  {
    code: 'df',
    name: 'Dermatofibroma',
    risk: 'Benign',
    description: 'A common, harmless fibrous skin nodule.',
  },
  {
    code: 'mel',
    name: 'Melanoma',
    risk: 'Malignant',
    description: 'The most dangerous skin cancer; early detection is critical.',
  },
  {
    code: 'nv',
    name: 'Melanocytic Nevi',
    risk: 'Benign',
    description: 'Common moles, usually harmless.',
  },
  {
    code: 'vasc',
    name: 'Vascular Lesions',
    risk: 'Benign',
    description: 'Benign lesions of blood vessels such as angiomas.',
  },
]

export const MODEL_DETAILS = [
  { label: 'Architecture', value: 'ResNet-50 (Transfer Learning)' },
  { label: 'Framework', value: 'PyTorch + Torchvision' },
  { label: 'Pretrained on', value: 'ImageNet (IMAGENET1K_V1)' },
  { label: 'Dataset', value: 'HAM10000 (10,015 images)' },
  { label: 'Classes', value: '7 lesion categories' },
  { label: 'Parameters', value: '~23.5M' },
  { label: 'Input size', value: '224 x 224 RGB' },
  { label: 'Optimizer', value: 'Adam' },
  { label: 'Loss', value: 'Cross-Entropy' },
  { label: 'Scheduler', value: 'ReduceLROnPlateau' },
  { label: 'Techniques', value: 'AMP, gradient clipping, early stopping' },
  { label: 'Validation accuracy', value: '86.39%' },
]

export const DISCLAIMER =
  'This tool is an AI research and educational demo, not a medical device. It does not provide a diagnosis. Always consult a qualified dermatologist for any skin concern.'
