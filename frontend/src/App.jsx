import { useState } from 'react';
import './App.css';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Results from './components/Results';
import Footer from './components/Footer';

export default function App() {
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(form) {
    setLoading(true);

    const payload = {
      Age: parseFloat(form.age),
      Gender: form.gender,
      StudyHoursPerDay: parseFloat(form.study),
      SocialMediaHours: parseFloat(form.social),
      PassiveEntertainmentHrs: parseFloat(form.entertainment),
      PoR: form.por === 'yes' ? 1 : 0,
      AttendancePercentage: parseFloat(form.attendance),
      SleepHoursPerNight: parseFloat(form.sleep),
      Diet_Quality: form.diet,
      Exercise_frequency: parseFloat(form.exercise),
      parental_education_level: form.parental,
      internet_quality: form.internet,
      mental_health_rating: parseFloat(form.mental),
      extracurricular_participation: form.extra === 'yes' ? 1 : 0,
      ProductivityScore: 7,
      SleepDebt: form.sleep_debt === 'yes' ? 1 : 0,
      TotalScreenTime: parseFloat(form.social) + parseFloat(form.entertainment)
    };

    try {
      const predRes = await fetch('http://127.0.0.1:5000/predict', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const predData = await predRes.json();
      const grade = predData.grade;

      const recRes = await fetch('http://127.0.0.1:5000/recommend', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
  grade,
  features: [
    { name: 'Study Hours/Day', value: payload.StudyHoursPerDay },
    { name: 'Sleep Hours/Night', value: payload.SleepHoursPerNight },
    { name: 'Attendance %', value: payload.AttendancePercentage },
    { name: 'Social Media Hours/Day', value: payload.SocialMediaHours },
    { name: 'Entertainment Hours/Day', value: payload.PassiveEntertainmentHrs },
    { name: 'Exercise Frequency/Week', value: payload.Exercise_frequency },
    { name: 'Mental Health Rating', value: payload.mental_health_rating },
    { name: 'Sleep Debt', value: payload.SleepDebt === 1 ? 'Yes' : 'No' },
    { name: 'Extracurricular', value: payload.extracurricular_participation === 1 ? 'Yes' : 'No' }
  ]
})
      });
      const recData = await recRes.json();

      setResults({ grade, recommendation: recData.recommendation });

    } catch (err) {
      alert('Error connecting to server. Make sure Flask is running.');
    }

    setLoading(false);
  }

  return (
    <div>
      <Navbar />
      <Hero onSubmit={handleSubmit} loading={loading} />
      <div style={{ maxWidth: '820px', margin: '0 auto', padding: '0 24px' }}>
        <Results results={results} />
      </div>
      <Footer />
    </div>
  );
}
