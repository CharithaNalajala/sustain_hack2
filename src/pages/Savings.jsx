// import React, { useState } from 'react';

// // The main App component that contains all the logic and UI
// const Savings = () => {
//   // State to hold the user's input data
//   const [formData, setFormData] = useState({
//     daily_energy_use_kwh: '',
//     has_efficient_appliances: '0', // Using string for select
//     number_of_residents: '',
//     average_heating_hours: '',
//   });

//   // State for the prediction result and any error messages
//   const [result, setResult] = useState(null);
//   const [error, setError] = useState(null);
//   const [isLoading, setIsLoading] = useState(false);

//   // Function to handle form input changes
//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData((prevData) => ({
//       ...prevData,
//       [name]: value,
//     }));
//   };

//   // Function to handle form submission and API call
//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setIsLoading(true);
//     setResult(null);
//     setError(null);

//     // Prepare the data to be sent to the Flask API
//     const dataToSend = {
//       daily_energy_use_kwh: parseFloat(formData.daily_energy_use_kwh),
//       has_efficient_appliances: parseInt(formData.has_efficient_appliances),
//       number_of_residents: parseInt(formData.number_of_residents),
//       average_heating_hours: parseFloat(formData.average_heating_hours),
//     };

//     try {
//       // Send the POST request to the Flask API
//       const response = await fetch('http://localhost:5000/predict', {
//         method: 'POST',
//         headers: {
//           'Content-Type': 'application/json',
//         },
//         body: JSON.stringify(dataToSend),
//       });

//       // Check if the response was successful
//       if (!response.ok) {
//         throw new Error('Network response was not ok');
//       }

//       const apiResult = await response.json();
//       setResult(apiResult); // Set the prediction result
//     } catch (err) {
//       setError('Failed to fetch data from the API. Make sure the Flask server is running.');
//       console.error('API call error:', err);
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   return (
//     <div className="min-h-screen bg-green-50 flex items-center justify-center p-4">
//       <div className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-2xl">
//         <h1 className="text-4xl font-bold text-center text-green-700 mb-6">
//           Sustainable Habits Assistant 🌿
//         </h1>
//         <p className="text-center text-gray-600 mb-8">
//           Enter your energy habits below to get a personalized tip on how to save.
//         </p>

//         <form onSubmit={handleSubmit} className="space-y-6">
//           <div className="flex flex-col">
//             <label htmlFor="daily_energy_use_kwh" className="text-gray-700 font-medium mb-1">
//               Daily Energy Use (kWh)
//             </label>
//             <input
//               type="number"
//               id="daily_energy_use_kwh"
//               name="daily_energy_use_kwh"
//               value={formData.daily_energy_use_kwh}
//               onChange={handleChange}
//               placeholder="e.g., 25.5"
//               step="0.1"
//               required
//               className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
//             />
//           </div>

//           <div className="flex flex-col">
//             <label htmlFor="number_of_residents" className="text-gray-700 font-medium mb-1">
//               Number of Residents
//             </label>
//             <input
//               type="number"
//               id="number_of_residents"
//               name="number_of_residents"
//               value={formData.number_of_residents}
//               onChange={handleChange}
//               placeholder="e.g., 3"
//               required
//               className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
//             />
//           </div>

//           <div className="flex flex-col">
//             <label htmlFor="average_heating_hours" className="text-gray-700 font-medium mb-1">
//               Average Heating Hours per Day
//             </label>
//             <input
//               type="number"
//               id="average_heating_hours"
//               name="average_heating_hours"
//               value={formData.average_heating_hours}
//               onChange={handleChange}
//               placeholder="e.g., 6.0"
//               step="0.1"
//               required
//               className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
//             />
//           </div>

//           <div className="flex flex-col">
//             <label htmlFor="has_efficient_appliances" className="text-gray-700 font-medium mb-1">
//               Do you have efficient appliances?
//             </label>
//             <select
//               id="has_efficient_appliances"
//               name="has_efficient_appliances"
//               value={formData.has_efficient_appliances}
//               onChange={handleChange}
//               required
//               className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
//             >
//               <option value="0">No</option>
//               <option value="1">Yes</option>
//             </select>
//           </div>

//           <button
//             type="submit"
//             disabled={isLoading}
//             className="w-full bg-green-600 text-white font-semibold py-3 rounded-lg shadow-md hover:bg-green-700 transition-colors duration-300 disabled:bg-green-400"
//           >
//             {isLoading ? 'Calculating...' : 'Get My Tip'}
//           </button>
//         </form>

//         {/* Display result or error */}
//         {isLoading && (
//           <div className="text-center mt-6 text-gray-500">
//             Calculating potential savings...
//           </div>
//         )}

//         {error && (
//           <div className="mt-6 p-4 bg-red-100 border border-red-400 text-red-700 rounded-lg">
//             <p className="font-bold">Error:</p>
//             <p>{error}</p>
//           </div>
//         )}

//         {result && (
//           <div className="mt-6 p-6 bg-green-100 border border-green-300 rounded-lg shadow-inner">
//             <h2 className="text-xl font-bold text-green-700 mb-2">Your Personalized Tip</h2>
//             <p className="text-green-800 text-lg">
//               {result.tip}
//             </p>
//             <p className="text-sm text-gray-600 mt-2">
//               Predicted savings: {result.predicted_savings} kWh/day
//             </p>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default Savings;


import React, { useState } from 'react';

const Savings = () => {
  // State to hold the user's input data
  const [formData, setFormData] = useState({
    daily_energy_use_kwh: '',
    has_efficient_appliances: '0',
    number_of_residents: '',
    average_heating_hours: '',
    has_water_saving_faucets: '0',
    weekly_waste_kg: '',
    is_recycled_last_week: '0',
  });

  // State for the prediction result and any error messages
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  // Function to handle form input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  // Function to generate a personalized tip based on user data
  const getPersonalizedTip = (userData) => {
    // These tips are based on the same logic as the Python script
    // but simplified for the client-side.
    if (userData.daily_energy_use_kwh > 35 && userData.average_heating_hours > 5) {
      return "Your energy consumption is quite high. Try reducing your heating time by 20% this week and unplug electronics when not in use. This could save a significant amount of energy!";
    } else if (userData.has_water_saving_faucets === 0) {
      return "Installing water-saving faucets can reduce your water consumption by up to 30%. This is a great way to save money and the environment! 💧";
    } else if (userData.weekly_waste_kg > 20 && userData.is_recycled_last_week === 0) {
      return "You're generating a lot of waste. Focus on recycling properly this week, and consider starting a compost bin for food scraps. ♻️";
    } else if (userData.daily_energy_use_kwh > 30 && userData.has_efficient_appliances === 0) {
      return "Your daily energy use is high. Consider upgrading old appliances to ENERGY STAR® certified models, especially your refrigerator or washing machine, to see significant savings.";
    } else if (userData.average_heating_hours > 6 && userData.number_of_residents > 3) {
      return "With multiple people in your home and high heating use, try setting the thermostat a few degrees lower and wearing warmer clothes inside. You can also use smart thermostats to optimize your heating schedule.";
    } else if (userData.weekly_waste_kg > 15 && userData.is_recycled_last_week === 0) {
      return "A significant portion of household waste can be recycled. Take a moment to learn what materials are recyclable in your area and create a dedicated recycling bin.";
    } else if (userData.has_efficient_appliances === 1 && userData.average_heating_hours > 2) {
      return "You've already invested in efficient appliances. A great next step is to seal drafts around your windows and doors to prevent heat from escaping during colder months.";
    } else {
      return "You are already a sustainability hero! Keep up the good work and share your habits with your community. 💚";
    }
  };

  // Function to handle form submission and API call
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setResult(null);
    setError(null);

    // Prepare the data to be sent to the Flask API
    const dataToSend = {
      daily_energy_use_kwh: parseFloat(formData.daily_energy_use_kwh),
      has_efficient_appliances: parseInt(formData.has_efficient_appliances),
      number_of_residents: parseInt(formData.number_of_residents),
      average_heating_hours: parseFloat(formData.average_heating_hours),
      has_water_saving_faucets: parseInt(formData.has_water_saving_faucets),
      weekly_waste_kg: parseFloat(formData.weekly_waste_kg),
      is_recycled_last_week: parseInt(formData.is_recycled_last_week),
    };

    try {
      // For a simplified demonstration, we'll generate the tip here
      // and calculate a simple predicted saving.
      const generatedTip = getPersonalizedTip(dataToSend);
      const predicted_savings = (dataToSend.daily_energy_use_kwh * 0.2).toFixed(2); // Simple mock calculation

      setResult({
        tip: generatedTip,
        predicted_savings: predicted_savings,
      });

      // NOTE: The code below is what you'd use for the actual API call.
      // const response = await fetch('http://localhost:5000/predict', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify(dataToSend),
      // });
      // if (!response.ok) {
      //   throw new Error('Network response was not ok');
      // }
      // const apiResult = await response.json();
      // setResult(apiResult);
    } catch (err) {
      setError('Failed to fetch data from the API. Make sure the Flask server is running.');
      console.error('API call error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-green-50 flex items-center justify-center p-4">
      <div className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-2xl">
        <h1 className="text-4xl font-bold text-center text-green-700 mb-6">
          Sustainable Habits Assistant 🌿
        </h1>
        <p className="text-center text-gray-600 mb-8">
          Enter your energy habits below to get a personalized tip on how to save.
        </p>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="flex flex-col">
            <label htmlFor="daily_energy_use_kwh" className="text-gray-700 font-medium mb-1">
              Daily Energy Use (kWh)
            </label>
            <input
              type="number"
              id="daily_energy_use_kwh"
              name="daily_energy_use_kwh"
              value={formData.daily_energy_use_kwh}
              onChange={handleChange}
              placeholder="e.g., 25.5"
              step="0.1"
              required
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>

          <div className="flex flex-col">
            <label htmlFor="number_of_residents" className="text-gray-700 font-medium mb-1">
              Number of Residents
            </label>
            <input
              type="number"
              id="number_of_residents"
              name="number_of_residents"
              value={formData.number_of_residents}
              onChange={handleChange}
              placeholder="e.g., 3"
              required
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>

          <div className="flex flex-col">
            <label htmlFor="average_heating_hours" className="text-gray-700 font-medium mb-1">
              Average Heating Hours per Day
            </label>
            <input
              type="number"
              id="average_heating_hours"
              name="average_heating_hours"
              value={formData.average_heating_hours}
              onChange={handleChange}
              placeholder="e.g., 6.0"
              step="0.1"
              required
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>
          
          <div className="flex flex-col">
            <label htmlFor="weekly_waste_kg" className="text-gray-700 font-medium mb-1">
              Weekly Waste (kg)
            </label>
            <input
              type="number"
              id="weekly_waste_kg"
              name="weekly_waste_kg"
              value={formData.weekly_waste_kg}
              onChange={handleChange}
              placeholder="e.g., 15.0"
              step="0.1"
              required
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>
          
          <div className="flex flex-col">
            <label htmlFor="has_efficient_appliances" className="text-gray-700 font-medium mb-1">
              Do you have efficient appliances?
            </label>
            <select
              id="has_efficient_appliances"
              name="has_efficient_appliances"
              value={formData.has_efficient_appliances}
              onChange={handleChange}
              required
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
            >
              <option value="0">No</option>
              <option value="1">Yes</option>
            </select>
          </div>
          
          <div className="flex flex-col">
            <label htmlFor="has_water_saving_faucets" className="text-gray-700 font-medium mb-1">
              Do you have water-saving faucets?
            </label>
            <select
              id="has_water_saving_faucets"
              name="has_water_saving_faucets"
              value={formData.has_water_saving_faucets}
              onChange={handleChange}
              required
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
            >
              <option value="0">No</option>
              <option value="1">Yes</option>
            </select>
          </div>
          
          <div className="flex flex-col">
            <label htmlFor="is_recycled_last_week" className="text-gray-700 font-medium mb-1">
              Did you recycle last week?
            </label>
            <select
              id="is_recycled_last_week"
              name="is_recycled_last_week"
              value={formData.is_recycled_last_week}
              onChange={handleChange}
              required
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
            >
              <option value="0">No</option>
              <option value="1">Yes</option>
            </select>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-green-600 text-white font-semibold py-3 rounded-lg shadow-md hover:bg-green-700 transition-colors duration-300 disabled:bg-green-400"
          >
            {isLoading ? 'Calculating...' : 'Get My Tip'}
          </button>
        </form>

        {/* Display result or error */}
        {isLoading && (
          <div className="text-center mt-6 text-gray-500">
            Calculating potential savings...
          </div>
        )}

        {error && (
          <div className="mt-6 p-4 bg-red-100 border border-red-400 text-red-700 rounded-lg">
            <p className="font-bold">Error:</p>
            <p>{error}</p>
          </div>
        )}

        {result && (
          <div className="mt-6 p-6 bg-green-100 border border-green-300 rounded-lg shadow-inner">
            <h2 className="text-xl font-bold text-green-700 mb-2">Your Personalized Tip</h2>
            <p className="text-green-800 text-lg">
              {result.tip}
            </p>
            <p className="text-sm text-gray-600 mt-2">
              Predicted savings: {result.predicted_savings} kWh/day
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Savings;