import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const OnboardingPrompt = ({ user, onComplete, onDismiss }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState({
    university: '',
    budget: '',
    preferences: []
  });

  const universities = [
    "Indian Institute of Technology (IIT) Bombay",
    "Indian Institute of Science (IISc) Bangalore", 
    "Delhi University",
    "Jawaharlal Nehru University (JNU)",
    "University of Mumbai",
    "Anna University Chennai",
    "Pune University",
    "Bangalore University"
  ];

  const budgetRanges = [
    { label: "Under ₹8,000", value: "0-8000" },
    { label: "₹8,000 - ₹12,000", value: "8000-12000" },
    { label: "₹12,000 - ₹18,000", value: "12000-18000" },
    { label: "Above ₹18,000", value: "18000+" }
  ];

  const preferences = [
    { id: 'ac', label: 'AC Required', icon: 'Snowflake' },
    { id: 'wifi', label: 'WiFi Essential', icon: 'Wifi' },
    { id: 'furnished', label: 'Fully Furnished', icon: 'Sofa' },
    { id: 'food', label: 'Food Included', icon: 'UtensilsCrossed' },
    { id: 'parking', label: 'Parking Space', icon: 'Car' },
    { id: 'security', label: '24/7 Security', icon: 'Shield' }
  ];

  const handleNext = () => {
    if (currentStep < 2) {
      setCurrentStep(currentStep + 1);
    } else {
      onComplete(formData);
    }
  };

  const handlePreferenceToggle = (prefId) => {
    setFormData(prev => ({
      ...prev,
      preferences: prev?.preferences?.includes(prefId)
        ? prev?.preferences?.filter(p => p !== prefId)
        : [...prev?.preferences, prefId]
    }));
  };

  const steps = [
    {
      title: "Select Your University",
      description: "Help us find PGs near your campus",
      content: (
        <div className="space-y-3">
          <Input
            type="text"
            placeholder="Search for your university..."
            value={formData?.university}
            onChange={(e) => setFormData(prev => ({ ...prev, university: e?.target?.value }))}
          />
          <div className="max-h-40 overflow-y-auto space-y-2">
            {universities?.filter(uni => uni?.toLowerCase()?.includes(formData?.university?.toLowerCase()))?.map((university, index) => (
                <button
                  key={index}
                  onClick={() => setFormData(prev => ({ ...prev, university }))}
                  className="w-full text-left p-2 hover:bg-muted rounded-lg text-sm transition-colors duration-200"
                >
                  {university}
                </button>
              ))}
          </div>
        </div>
      )
    },
    {
      title: "What\'s Your Budget?",
      description: "Set your monthly rent budget",
      content: (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {budgetRanges?.map((range, index) => (
            <button
              key={index}
              onClick={() => setFormData(prev => ({ ...prev, budget: range?.value }))}
              className={`p-3 rounded-lg border text-left transition-all duration-200 ${
                formData?.budget === range?.value
                  ? 'border-primary bg-primary/5 text-primary' :'border-border hover:border-primary/50'
              }`}
            >
              <div className="font-medium">{range?.label}</div>
            </button>
          ))}
        </div>
      )
    },
    {
      title: "Your Preferences",
      description: "What amenities are important to you?",
      content: (
        <div className="grid grid-cols-2 gap-3">
          {preferences?.map((pref) => (
            <button
              key={pref?.id}
              onClick={() => handlePreferenceToggle(pref?.id)}
              className={`flex items-center space-x-2 p-3 rounded-lg border text-left transition-all duration-200 ${
                formData?.preferences?.includes(pref?.id)
                  ? 'border-primary bg-primary/5 text-primary' :'border-border hover:border-primary/50'
              }`}
            >
              <Icon name={pref?.icon} size={16} />
              <span className="text-sm">{pref?.label}</span>
            </button>
          ))}
        </div>
      )
    }
  ];

  if (!user || user?.isOnboarded) {
    return null;
  }

  return (
    <div className="bg-gradient-to-br from-primary/5 to-accent/5 rounded-xl p-6 mb-6">
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="text-lg font-semibold text-foreground">
            Welcome to PG Finder! 👋
          </h3>
          <p className="text-sm text-muted-foreground">
            Let's personalize your experience
          </p>
        </div>
        <Button
          variant="ghost"
          size="icon"
          onClick={onDismiss}
          className="w-8 h-8"
        >
          <Icon name="X" size={16} />
        </Button>
      </div>
      <div className="mb-4">
        <div className="flex items-center space-x-2 mb-2">
          {steps?.map((_, index) => (
            <div
              key={index}
              className={`h-2 flex-1 rounded-full transition-colors duration-200 ${
                index <= currentStep ? 'bg-primary' : 'bg-muted'
              }`}
            />
          ))}
        </div>
        <p className="text-xs text-muted-foreground">
          Step {currentStep + 1} of {steps?.length}
        </p>
      </div>
      <div className="mb-6">
        <h4 className="font-medium text-foreground mb-2">
          {steps?.[currentStep]?.title}
        </h4>
        <p className="text-sm text-muted-foreground mb-4">
          {steps?.[currentStep]?.description}
        </p>
        {steps?.[currentStep]?.content}
      </div>
      <div className="flex space-x-3">
        {currentStep > 0 && (
          <Button
            variant="outline"
            onClick={() => setCurrentStep(currentStep - 1)}
            iconName="ChevronLeft"
            iconPosition="left"
          >
            Back
          </Button>
        )}
        <Button
          variant="default"
          onClick={handleNext}
          disabled={
            (currentStep === 0 && !formData?.university) ||
            (currentStep === 1 && !formData?.budget)
          }
          iconName={currentStep === 2 ? "Check" : "ChevronRight"}
          iconPosition="right"
          className="flex-1"
        >
          {currentStep === 2 ? "Complete Setup" : "Next"}
        </Button>
      </div>
    </div>
  );
};

export default OnboardingPrompt;