import { useState } from 'react';

export default function Hero({ onSubmit, loading }) {
  const [form, setForm] = useState({
    study: '', sleep: '', attendance: '', social: '',
    entertainment: '', exercise: '', age: '', mental: '',
    gender: '', diet: '', parental: '', internet: '',
    sleep_debt: 'no', por: 'no', extra: 'no'
  });

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit() {
  const required = ['study', 'sleep', 'attendance', 'social', 'entertainment', 
                    'exercise', 'age', 'mental', 'gender', 'diet', 'parental', 'internet'];
  for (const field of required) {
    if (!form[field]) {
      alert('Please fill in all fields before predicting.');
      return;
    }
  }
  onSubmit(form);
}

  return (
    <main>
      <div className="page-header">
        <h1>Predict your <em>grade</em></h1>
        <p>Fill in your daily routine and personal factors to get an estimated academic score.</p>
      </div>

      <div className="card">

        {/* Daily Routine */}
        <div className="form-section">
          <div className="section-label">Daily Routine</div>
          <div className="grid">
            <div className="field">
              <label>Study hours / day</label>
              <input type="number" name="study" value={form.study} onChange={handleChange}
                placeholder="e.g. 5" min="0" max="24" step="0.5" required />
            </div>
            <div className="field">
              <label>Sleep hours / night</label>
              <input type="number" name="sleep" value={form.sleep} onChange={handleChange}
                placeholder="e.g. 7" min="0" max="24" step="0.5" required />
            </div>
            <div className="field">
              <label>Attendance %</label>
              <input type="number" name="attendance" value={form.attendance} onChange={handleChange}
                placeholder="e.g. 85" min="0" max="100" required />
            </div>
            <div className="field">
              <label>Social media hours / day</label>
              <input type="number" name="social" value={form.social} onChange={handleChange}
                placeholder="e.g. 2" min="0" max="24" step="0.5" required />
            </div>
            <div className="field">
              <label>Entertainment hours / day</label>
              <input type="number" name="entertainment" value={form.entertainment} onChange={handleChange}
                placeholder="e.g. 1.5" min="0" max="24" step="0.5" required />
            </div>
            <div className="field">
              <label>Exercise frequency / week</label>
              <input type="number" name="exercise" value={form.exercise} onChange={handleChange}
                placeholder="e.g. 3" min="0" max="14" required />
            </div>
          </div>
        </div>

        <div className="form-section">
          <div className="section-label">Personal</div>
          <div className="grid">
            <div className="field">
              <label>Age</label>
              <input type="number" name="age" value={form.age} onChange={handleChange}
                placeholder="e.g. 20" min="10" max="60" required />
            </div>
            <div className="field">
              <label>Mental health rating (1–10)</label>
              <input type="number" name="mental" value={form.mental} onChange={handleChange}
                placeholder="e.g. 7" min="1" max="10" required />
            </div>
            <div className="field">
              <label>Gender</label>
              <select name="gender" value={form.gender} onChange={handleChange} required>
                <option value="" disabled>Select</option>
                <option>Male</option>
                <option>Female</option>
                <option>Other</option>
              </select>
            </div>
            <div className="field">
              <label>Diet quality</label>
              <select name="diet" value={form.diet} onChange={handleChange} required>
                <option value="" disabled>Select</option>
                <option>Poor</option>
                <option>Fair</option>
                <option>Good</option>
              </select>
            </div>
            <div className="field">
              <label>Parental education level</label>
              <select name="parental" value={form.parental} onChange={handleChange} required>
                <option value="" disabled>Select</option>
                <option>High School</option>
                <option>Bachelor</option>
                <option>Master</option>
              </select>
            </div>
            <div className="field">
              <label>Internet quality</label>
              <select name="internet" value={form.internet} onChange={handleChange} required>
                <option value="" disabled>Select</option>
                <option>Poor</option>
                <option>Average</option>
                <option>Good</option>
              </select>
            </div>
          </div>
        </div>

        <div className="form-section">
          <div className="section-label">Quick Questions</div>
          <div className="radio-grid">

            <div className="radio-field">
              <span className="field-label">Sleep debt?</span>
              <div className="toggle-group">
                <input type="radio" name="sleep_debt" id="sd_yes" value="yes"
                  checked={form.sleep_debt === 'yes'} onChange={handleChange} />
                <label htmlFor="sd_yes">Yes</label>
                <input type="radio" name="sleep_debt" id="sd_no" value="no"
                  checked={form.sleep_debt === 'no'} onChange={handleChange} />
                <label htmlFor="sd_no">No</label>
              </div>
            </div>

            <div className="radio-field">
              <span className="field-label">PoR stable?</span>
              <div className="toggle-group">
                <input type="radio" name="por" id="por_yes" value="yes"
                  checked={form.por === 'yes'} onChange={handleChange} />
                <label htmlFor="por_yes">Yes</label>
                <input type="radio" name="por" id="por_no" value="no"
                  checked={form.por === 'no'} onChange={handleChange} />
                <label htmlFor="por_no">No</label>
              </div>
            </div>

            <div className="radio-field">
              <span className="field-label">Extracurricular participation?</span>
              <div className="toggle-group">
                <input type="radio" name="extra" id="ex_yes" value="yes"
                  checked={form.extra === 'yes'} onChange={handleChange} />
                <label htmlFor="ex_yes">Yes</label>
                <input type="radio" name="extra" id="ex_no" value="no"
                  checked={form.extra === 'no'} onChange={handleChange} />
                <label htmlFor="ex_no">No</label>
              </div>
            </div>

          </div>
        </div>

        <div className="submit-wrap">
          <button className="btn-submit" onClick={handleSubmit} disabled={loading}>
            {loading && <span className="spinner" />}
            <span>{loading ? 'Predicting…' : 'Predict Grade'}</span>
          </button>
        </div>

      </div>
    </main>
  );
}