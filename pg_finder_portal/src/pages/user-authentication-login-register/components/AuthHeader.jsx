import React from 'react';
import Icon from '../../../components/AppIcon';

const AuthHeader = () => {
  return (
    <div className="text-center mb-8">
      <div className="flex items-center justify-center mb-4">
        <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center">
          <Icon name="Home" size={24} color="white" />
        </div>
      </div>
      <h1 className="text-2xl font-bold text-foreground mb-2">
        Welcome to PG Finder
      </h1>
      <p className="text-muted-foreground">
        Find your perfect paying guest accommodation or list your property
      </p>
    </div>
  );
};

export default AuthHeader;