import React, { useReducer } from "react";

const initialState = {
  formData: {
    name: "",
    email: "",
    username: "",
    password: "",
  },
  currentStep: 1,
  isSubmitted: false,
};

function reducer(state, action) {
  switch (action.type) {
    case "UPDATE_FIELD":
      return {
        ...state,
        formData: {
          ...state.formData,
          [action.field]: action.value,
        },
      };
    case "NEXT_STEP":
      return { ...state, currentStep: state.currentStep + 1 };
    case "PREVIOUS_STEP":
      return { ...state, currentStep: state.currentStep - 1 };
    case "SUBMIT_FORM":
      return { ...state, isSubmitted: true };
    case "RESET_FORM":
      return initialState;
    default:
      return state;
  }
}

export default function Former() {
  const [state, dispatch] = useReducer(reducer, initialState);

  const { formData, currentStep, isSubmitted } = state;

  const handleChange = (e) => {
    dispatch({
      type: "UPDATE_FIELD",
      field: e.target.name,
      value: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch({ type: "SUBMIT_FORM" });
  };

  if (isSubmitted) {
    return (
      <div>
        <h2>Form Submitted Successfully ✅</h2>
        <pre>{JSON.stringify(formData, null, 2)}</pre>
        <button onClick={() => dispatch({ type: "RESET_FORM" })}>
          Reset
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2>Step {currentStep} of 3</h2>

      {currentStep === 1 && (
        <div>
          <input
            name="name"
            placeholder="Name"
            value={formData.name}
            onChange={handleChange}
          />
          <input
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
          />
        </div>
      )}

      {currentStep === 2 && (
        <div>
          <input
            name="username"
            placeholder="Username"
            value={formData.username}
            onChange={handleChange}
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
          />
        </div>
      )}

      {currentStep === 3 && (
        <div>
          <h3>Review Your Details</h3>
          <p>Name: {formData.name}</p>
          <p>Email: {formData.email}</p>
          <p>Username: {formData.username}</p>
          <p>Password: {formData.password}</p>
          <button type="submit">Submit</button>
        </div>
      )}

      <div>
        {currentStep > 1 && (
          <button
            type="button"
            onClick={() => dispatch({ type: "PREVIOUS_STEP" })}
          >
            Previous
          </button>
        )}
        {currentStep < 3 && (
          <button
            type="button"
            onClick={() => dispatch({ type: "NEXT_STEP" })}
            disabled={
              (currentStep === 1 && (!formData.name || !formData.email)) ||
              (currentStep === 2 && (!formData.username || !formData.password))
            }
          >
            Next
          </button>
        )}
      </div>
    </form>
  );
}