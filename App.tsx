
import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { ImageUploader } from './components/ImageUploader';
import { RadioSelector } from './components/RadioSelector';
import { LoadingSpinner } from './components/LoadingSpinner';
import { SparklesIcon, PhotoIcon, AlertTriangleIcon } from './components/IconComponents';
import { 
  STYLE_OPTIONS,
  AGE_OPTIONS,
  OUTFIT_OPTIONS,
  BACKGROUND_OPTIONS,
  LIGHTING_OPTIONS,
  CAMERA_OPTIONS,
  NEGATIVE_PROMPT 
} from './constants';
import type { CustomizationOptions, ImageFile } from './types';
import { generatePortrait } from './services/geminiService';

const App: React.FC = () => {
  const [options, setOptions] = useState<CustomizationOptions>({
    style: STYLE_OPTIONS[0].value,
    age: AGE_OPTIONS[0].value,
    outfit: OUTFIT_OPTIONS[0].value,
    background: BACKGROUND_OPTIONS[0].value,
    lighting: LIGHTING_OPTIONS[0].value,
    camera: CAMERA_OPTIONS[0].value,
  });
  const [imageFile, setImageFile] = useState<ImageFile | null>(null);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleOptionChange = useCallback(<K extends keyof CustomizationOptions>(option: K, value: CustomizationOptions[K]) => {
    setOptions(prev => ({ ...prev, [option]: value }));
  }, []);

  const handleGenerateClick = async () => {
    if (!imageFile) {
      setError('Please upload an image of the jewelry first.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setGeneratedImage(null);

    try {
      let prompt = `Generate an ultra-realistic high-quality image using the uploaded jewelry. Do not change or alter any detail, size, shape, color, or design of the jewelry. The jewelry must remain exactly as in the uploaded photo. The output quality must be Ultra HD, with sharp focus on the jewelry, and realistic textures.\n\n`;

      const isWomanInScene = options.style === 'wear' || options.style === 'hold';

      switch (options.style) {
        case 'wear':
          prompt += `Create a ${options.camera} of an elegant Indian woman in the ${options.age} age range. She is wearing a ${options.outfit} and is gracefully wearing the jewelry from the uploaded photo. Ensure natural skin tones.`;
          break;
        case 'hold':
          prompt += `Create a ${options.camera} of an elegant Indian woman in the ${options.age} age range. She is wearing a ${options.outfit} and is holding the jewelry from the uploaded photo in her hand. Ensure her hands are realistic and graceful, and her skin tones are natural.`;
          break;
        case 'stand':
          prompt += `Display the jewelry from the uploaded photo on a professional jewelry stand. The camera framing is a ${options.camera}.`;
          break;
      }
      
      prompt += `\n- Background: ${options.background}.`;
      prompt += `\n- Lighting: ${options.lighting}.`;

      prompt += `\n\n🚫 NEGATIVE PROMPT: ${NEGATIVE_PROMPT}`;
      
      const result = await generatePortrait(prompt, imageFile);
      setGeneratedImage(result);

    } catch (err) {
      console.error(err);
      setError(err instanceof Error ? err.message : 'An unknown error occurred during image generation.');
    } finally {
      setIsLoading(false);
    }
  };

  const isWomanInScene = options.style === 'wear' || options.style === 'hold';

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 font-sans">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Controls Column */}
          <div className="bg-gray-800/50 rounded-2xl shadow-2xl p-6 lg:p-8 border border-gray-700 backdrop-blur-sm">
            <h2 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500 mb-6">
              Style Your Portrait
            </h2>
            
            <div className="space-y-6">
              <ImageUploader onImageUpload={setImageFile} />
              
              <RadioSelector heading="Style Options" options={STYLE_OPTIONS} value={options.style} onChange={(val) => handleOptionChange('style', val)} />
              
              {isWomanInScene && (
                <div className="space-y-6 border-l-2 border-purple-500/30 pl-4 ml-2">
                  <RadioSelector heading="Age of Woman" options={AGE_OPTIONS} value={options.age} onChange={(val) => handleOptionChange('age', val)} />
                  <RadioSelector heading="Outfit" options={OUTFIT_OPTIONS} value={options.outfit} onChange={(val) => handleOptionChange('outfit', val)} />
                </div>
              )}
              
              <RadioSelector heading="Background Style" options={BACKGROUND_OPTIONS} value={options.background} onChange={(val) => handleOptionChange('background', val)} />
              <RadioSelector heading="Lighting" options={LIGHTING_OPTIONS} value={options.lighting} onChange={(val) => handleOptionChange('lighting', val)} />
              <RadioSelector heading="Camera Framing" options={CAMERA_OPTIONS} value={options.camera} onChange={(val) => handleOptionChange('camera', val)} />

              <button
                onClick={handleGenerateClick}
                disabled={isLoading || !imageFile}
                className="w-full flex items-center justify-center gap-3 text-lg font-semibold py-4 px-6 rounded-lg transition-all duration-300 ease-in-out bg-gradient-to-r from-purple-600 to-pink-600 text-white hover:from-purple-700 hover:to-pink-700 shadow-lg hover:shadow-pink-500/40 disabled:opacity-50 disabled:cursor-not-allowed disabled:shadow-none transform hover:scale-105"
              >
                {isLoading ? (
                  <>
                    <LoadingSpinner />
                    Generating...
                  </>
                ) : (
                  <>
                    <SparklesIcon />
                    Generate Image
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Output Column */}
          <div className="bg-gray-800/50 rounded-2xl shadow-2xl p-6 lg:p-8 border border-gray-700 flex flex-col justify-center items-center min-h-[60vh]">
            {error && (
                <div className="text-center text-red-400 bg-red-900/50 p-4 rounded-lg">
                    <AlertTriangleIcon className="mx-auto h-12 w-12" />
                    <h3 className="mt-2 text-lg font-semibold">Generation Failed</h3>
                    <p className="mt-1 text-sm">{error}</p>
                </div>
            )}
            {!isLoading && !generatedImage && !error && (
              <div className="text-center text-gray-400">
                <PhotoIcon className="mx-auto h-24 w-24 text-gray-600" />
                <h3 className="mt-4 text-xl font-semibold">Your Image Awaits</h3>
                <p className="mt-1 text-gray-500">Upload jewelry and set your style to begin.</p>
              </div>
            )}
            {isLoading && (
              <div className="text-center">
                <LoadingSpinner />
                <p className="mt-4 text-lg font-medium text-purple-300 animate-pulse">
                  Crafting your masterpiece...
                </p>
                <p className="text-sm text-gray-400 mt-2">This may take a moment.</p>
              </div>
            )}
            {generatedImage && !isLoading && (
              <div className="w-full h-full">
                 <img src={generatedImage} alt="Generated Portrait" className="w-full h-full object-contain rounded-lg shadow-2xl" />
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;
