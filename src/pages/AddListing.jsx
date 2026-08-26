import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiCheck } from 'react-icons/fi';
import toast from 'react-hot-toast';
import { ROUTES } from '../constants/routes';
import StepLocation from '../components/listings/StepLocation';
import StepSpaceDetails from '../components/listings/StepSpaceDetails';
import StepPricing from '../components/listings/StepPricing';
import StepAvailability from '../components/listings/StepAvailability';
import StepPhotos from '../components/listings/StepPhotos';
import listingService from '../services/listingService';

const AddListing = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [formData, setFormData] = useState({
    // Step 1: Location
    title: '',
    address: '',
    landmark: '',
    city: '',
    state: '',
    pincode: '',
    // Step 2: Space Details
    spaceType: '',
    vehicleTypes: [],
    totalSpots: 1,
    amenities: [],
    instructions: '',
    // Step 3: Pricing
    pricingType: 'hourly',
    pricePerHour: '',
    pricePerDay: '',
    pricePerMonth: '',
    // Step 4: Availability
    availableDays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    startTime: '06:00',
    endTime: '22:00',
    // Step 5: Photos
    photos: [],
  });

  const [errors, setErrors] = useState({});
  const totalSteps = 5;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const toggleArrayItem = (field, item) => {
    setFormData((prev) => ({
      ...prev,
      [field]: prev[field].includes(item)
        ? prev[field].filter((i) => i !== item)
        : [...prev[field], item],
    }));
  };

  const validateStep = () => {
    const newErrors = {};

    if (currentStep === 1) {
      if (!formData.title.trim()) newErrors.title = 'Title is required';
      if (!formData.address.trim()) newErrors.address = 'Address is required';
      if (!formData.city.trim()) newErrors.city = 'City is required';
      if (!formData.pincode.trim()) newErrors.pincode = 'Pincode is required';
    }

    if (currentStep === 2) {
      if (!formData.spaceType) newErrors.spaceType = 'Select space type';
      if (formData.vehicleTypes.length === 0) newErrors.vehicleTypes = 'Select at least one vehicle type';
    }

    if (currentStep === 3) {
      if (formData.pricingType === 'hourly' && !formData.pricePerHour) newErrors.pricePerHour = 'Set hourly price';
      if (formData.pricingType === 'daily' && !formData.pricePerDay) newErrors.pricePerDay = 'Set daily price';
      if (formData.pricingType === 'monthly' && !formData.pricePerMonth) newErrors.pricePerMonth = 'Set monthly price';
    }

    if (currentStep === 4) {
      if (formData.availableDays.length === 0) newErrors.availableDays = 'Select at least one day';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep()) {
      setCurrentStep((prev) => Math.min(prev + 1, totalSteps));
    }
  };

  const handleBack = () => {
    setCurrentStep((prev) => Math.max(prev - 1, 1));
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    try {
      const payload = {
        title: formData.title,
        description: formData.instructions || formData.title,
        address: formData.address,
        city: formData.city,
        pincode: formData.pincode,
        landmark: formData.landmark,
        lat: formData.lat,
        lng: formData.lng,
        spaceType: formData.spaceType,
        vehicleTypes: formData.vehicleTypes,
        amenities: formData.amenities,
        pricePerHour: parseFloat(formData.pricePerHour) || 0,
        pricePerDay: parseFloat(formData.pricePerDay) || 0,
        pricePerMonth: parseFloat(formData.pricePerMonth) || 0,
        totalSpots: parseInt(formData.totalSpots) || 1,
        availableDays: formData.availableDays,
        startTime: formData.startTime,
        endTime: formData.endTime,
        photos: formData.photos,
        instructions: formData.instructions,
      };

      await listingService.create(payload);
      toast.success('Listing published successfully!');
      navigate(ROUTES.HOST_DASHBOARD);
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to create listing';
      toast.error(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const stepLabels = ['Location', 'Details', 'Pricing', 'Availability', 'Photos'];

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-2xl mx-auto px-4">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900">List Your Parking Space</h1>
          <p className="text-gray-500 mt-1">Fill in details about your space to start earning</p>
        </div>

        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            {stepLabels.map((label, i) => (
              <div key={i} className="flex flex-col items-center">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  i + 1 < currentStep
                    ? 'bg-secondary-500 text-white'
                    : i + 1 === currentStep
                    ? 'bg-primary-600 text-white'
                    : 'bg-gray-200 text-gray-500'
                }`}>
                  {i + 1 < currentStep ? <FiCheck /> : i + 1}
                </div>
                <span className="text-xs text-gray-500 mt-1 hidden sm:block">{label}</span>
              </div>
            ))}
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-primary-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${(currentStep / totalSteps) * 100}%` }}
            ></div>
          </div>
        </div>

        {/* Form Card */}
        <div className="bg-white rounded-2xl shadow-md p-6 md:p-8">
          {currentStep === 1 && (
            <StepLocation formData={formData} handleChange={handleChange} setFormData={setFormData} errors={errors} />
          )}
          {currentStep === 2 && (
            <StepSpaceDetails
              formData={formData}
              handleChange={handleChange}
              toggleArrayItem={toggleArrayItem}
              errors={errors}
            />
          )}
          {currentStep === 3 && (
            <StepPricing formData={formData} handleChange={handleChange} errors={errors} />
          )}
          {currentStep === 4 && (
            <StepAvailability
              formData={formData}
              handleChange={handleChange}
              toggleArrayItem={toggleArrayItem}
              errors={errors}
            />
          )}
          {currentStep === 5 && (
            <StepPhotos formData={formData} setFormData={setFormData} />
          )}

          {/* Navigation Buttons */}
          <div className="flex justify-between mt-8 pt-6 border-t border-gray-100">
            {currentStep > 1 ? (
              <button onClick={handleBack} className="btn-outline">
                Back
              </button>
            ) : (
              <div></div>
            )}

            {currentStep < totalSteps ? (
              <button onClick={handleNext} className="btn-primary">
                Next Step
              </button>
            ) : (
              <button
                onClick={handleSubmit}
                disabled={isSubmitting}
                className={`btn-secondary ${isSubmitting ? 'opacity-60 cursor-not-allowed' : ''}`}
              >
                {isSubmitting ? 'Publishing...' : '✓ Publish Listing'}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddListing;
