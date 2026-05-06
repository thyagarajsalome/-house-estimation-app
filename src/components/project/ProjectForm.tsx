import React, { useState } from 'react';
import { HouseType, Region } from '../../types';
import { Input } from '../ui/Input';
import { Select } from '../ui/Input';
import { Button } from '../ui/Button';

interface ProjectFormProps {
  onSubmit: (data: {
    name: string;
    location: string;
    houseType: HouseType;
    builtUpArea: number;
    region: Region;
  }) => void;
  initialData?: {
    name: string;
    location: string;
    houseType: HouseType;
    builtUpArea: number;
    region: Region;
  };
}

const houseTypeOptions: { value: HouseType; label: string }[] = [
  { value: '1BHK', label: '1 BHK' },
  { value: '2BHK', label: '2 BHK' },
  { value: '3BHK', label: '3 BHK' },
  { value: '4BHK', label: '4 BHK' },
  { value: 'Villa', label: 'Villa' },
  { value: 'Commercial', label: 'Commercial Building' },
];

const regionOptions: { value: Region; label: string }[] = [
  { value: 'North', label: 'North India' },
  { value: 'South', label: 'South India' },
  { value: 'East', label: 'East India' },
  { value: 'West', label: 'West India' },
  { value: 'Central', label: 'Central India' },
];

export const ProjectForm: React.FC<ProjectFormProps> = ({ onSubmit, initialData }) => {
  const [name, setName] = useState(initialData?.name || '');
  const [location, setLocation] = useState(initialData?.location || '');
  const [houseType, setHouseType] = useState<HouseType>(initialData?.houseType || '3BHK');
  const [builtUpArea, setBuiltUpArea] = useState(initialData?.builtUpArea || 1500);
  const [region, setRegion] = useState<Region>(initialData?.region || 'North');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({ name, location, houseType, builtUpArea, region });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <Input
        label="Project Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Enter project name"
        required
      />

      <Input
        label="Location"
        value={location}
        onChange={(e) => setLocation(e.target.value)}
        placeholder="Enter project location"
        required
      />

      <Select
        label="House Type"
        value={houseType}
        onChange={(e) => setHouseType(e.target.value as HouseType)}
        options={houseTypeOptions}
      />

      <Input
        label="Built-up Area (sq ft)"
        type="number"
        value={builtUpArea}
        onChange={(e) => setBuiltUpArea(Number(e.target.value))}
        min={100}
        required
      />

      <Select
        label="Region"
        value={region}
        onChange={(e) => setRegion(e.target.value as Region)}
        options={regionOptions}
      />

      <Button type="submit" className="w-full">
        Calculate Estimate
      </Button>
    </form>
  );
};
