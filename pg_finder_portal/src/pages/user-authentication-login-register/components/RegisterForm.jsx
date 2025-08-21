import React, { useState } from 'react';
import { useAuth } from '../../../contexts/AuthContext';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

const RegisterForm = ({ onSuccess, onError, isLoading, setIsLoading }) => {
  const { signUp } = useAuth();
  const [formData, setFormData] = useState({
    full_name: '',
    email: '',
    password: '',
    confirmPassword: '',
    phone: '',
    role: 'student',
    university: '',
    preferred_location: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e?.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleRoleChange = (value) => {
    setFormData(prev => ({
      ...prev,
      role: value
    }));
  };

  const validateForm = () => {
    if (!formData?.full_name?.trim()) {
      onError('Full name is required');
      return false;
    }
    
    if (!formData?.email?.trim()) {
      onError('Email is required');
      return false;
    }
    
    if (!formData?.password) {
      onError('Password is required');
      return false;
    }
    
    if (formData?.password?.length < 6) {
      onError('Password must be at least 6 characters');
      return false;
    }
    
    if (formData?.password !== formData?.confirmPassword) {
      onError('Passwords do not match');
      return false;
    }

    return true;
  };

  const handleSubmit = async (e) => {
    e?.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsLoading(true);
    
    try {
      const userData = {
        full_name: formData?.full_name,
        role: formData?.role,
        phone: formData?.phone,
        university: formData?.university,
        preferred_location: formData?.preferred_location
      };

      const { user, error } = await signUp(formData?.email, formData?.password, userData);
      
      if (error) {
        onError(error?.message || 'Failed to create account');
        return;
      }

      if (user) {
        // Show success message for email confirmation
        onError(null); // Clear any previous errors
        onSuccess();
      }
    } catch (error) {
      onError('Something went wrong. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label htmlFor="full_name" className="block text-sm font-medium text-foreground mb-1">
          Full Name
        </label>
        <Input
          id="full_name"
          name="full_name"
          type="text"
          value={formData?.full_name}
          onChange={handleChange}
          placeholder="Enter your full name"
          disabled={isLoading}
          required
        />
      </div>
      <div>
        <label htmlFor="email" className="block text-sm font-medium text-foreground mb-1">
          Email Address
        </label>
        <Input
          id="email"
          name="email"
          type="email"
          value={formData?.email}
          onChange={handleChange}
          placeholder="Enter your email"
          disabled={isLoading}
          required
        />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label htmlFor="password" className="block text-sm font-medium text-foreground mb-1">
            Password
          </label>
          <div className="relative">
            <Input
              id="password"
              name="password"
              type={showPassword ? 'text' : 'password'}
              value={formData?.password}
              onChange={handleChange}
              placeholder="Enter password"
              disabled={isLoading}
              required
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
              disabled={isLoading}
            >
              {showPassword ? (
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
              ) : (
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.878 9.878L3 3m6.878 6.878L21 21" />
                </svg>
              )}
            </button>
          </div>
        </div>

        <div>
          <label htmlFor="confirmPassword" className="block text-sm font-medium text-foreground mb-1">
            Confirm Password
          </label>
          <div className="relative">
            <Input
              id="confirmPassword"
              name="confirmPassword"
              type={showConfirmPassword ? 'text' : 'password'}
              value={formData?.confirmPassword}
              onChange={handleChange}
              placeholder="Confirm password"
              disabled={isLoading}
              required
            />
            <button
              type="button"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
              disabled={isLoading}
            >
              {showConfirmPassword ? (
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
              ) : (
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.878 9.878L3 3m6.878 6.878L21 21" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>
      <div>
        <label htmlFor="phone" className="block text-sm font-medium text-foreground mb-1">
          Phone Number
        </label>
        <Input
          id="phone"
          name="phone"
          type="tel"
          value={formData?.phone}
          onChange={handleChange}
          placeholder="Enter your phone number"
          disabled={isLoading}
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-foreground mb-1">
          I am a
        </label>
        <Select
          value={formData?.role}
          onValueChange={handleRoleChange}
          disabled={isLoading}
        >
          <option value="student">Student</option>
          <option value="pg_owner">PG Owner</option>
        </Select>
      </div>
      {formData?.role === 'student' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="university" className="block text-sm font-medium text-foreground mb-1">
              University/College
            </label>
            <Input
              id="university"
              name="university"
              type="text"
              value={formData?.university}
              onChange={handleChange}
              placeholder="Enter your university"
              disabled={isLoading}
            />
          </div>

          <div>
            <label htmlFor="preferred_location" className="block text-sm font-medium text-foreground mb-1">
              Preferred Location
            </label>
            <Input
              id="preferred_location"
              name="preferred_location"
              type="text"
              value={formData?.preferred_location}
              onChange={handleChange}
              placeholder="e.g., Koramangala, HSR Layout"
              disabled={isLoading}
            />
          </div>
        </div>
      )}
      <div className="flex items-start space-x-2">
        <input 
          type="checkbox" 
          id="terms" 
          className="mt-1 rounded border-border" 
          required
          disabled={isLoading}
        />
        <label htmlFor="terms" className="text-sm text-muted-foreground">
          I agree to the{' '}
          <a href="#" className="text-primary hover:text-primary/80">
            Terms of Service
          </a>{' '}
          and{' '}
          <a href="#" className="text-primary hover:text-primary/80">
            Privacy Policy
          </a>
        </label>
      </div>
      <Button
        type="submit"
        className="w-full"
        disabled={isLoading}
      >
        {isLoading ? (
          <>
            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-primary-foreground mr-2"></div>
            Creating Account...
          </>
        ) : (
          'Create Account'
        )}
      </Button>
    </form>
  );
};

export default RegisterForm;