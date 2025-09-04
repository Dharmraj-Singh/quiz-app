// QuizContext
// Centralized quiz state using React's useReducer to model a simple state machine.
// Why: co-locating quiz flow (loading → inProgress → finished/error) avoids prop drilling,
// keeps transitions explicit, and makes it easy to test and add features (e.g., timer, difficulty).
import React, { createContext, useContext, useReducer } from "react";
import { fetchQuestions } from "../lib/opentdb";
import { saveHighScore } from "../lib/storage";

const QuizContext = createContext();

// Minimal but complete state to drive the UI
const initialState = {
	status: "idle", // idle | loading | inProgress | finished | error
	questions: [],
	currentIndex: 0,
	answers: {}, // { questionId: { selected, correct, timedOut } }
	score: 0,
	difficulty: "easy",
	error: null
};

// Reducer enumerates all transitions. Each case returns a new immutable state.
function reducer(state, action) {
	switch (action.type) {
		case "LOAD_START":
			return { ...state, status: "loading", error: null, questions: [] };
		case "LOAD_SUCCESS":
			return { ...state, status: "inProgress", questions: action.payload, currentIndex: 0, answers: {}, score: 0};
		case "LOAD_ERROR":
			return { ...state, status: "error", error: action.payload };
		case "SELECT":
			return {
				...state,
				answers: {
					...state.answers,
					[action.qid]: { selected: action.answer, correct: action.correct, timedOut: false }
				}
			};
		case "TIMEOUT":
			return {
				...state,
				answers: {
					...state.answers,
					[action.qid]: { selected: null, correct: false, timedOut: true }
				}
			};
		case "NEXT":
			return { ...state, currentIndex: Math.min(state.currentIndex + 1, state.questions.length - 1) };
		case "PREV":
			return { ...state, currentIndex: Math.max(state.currentIndex - 1, 0) };
		case "SUBMIT": {
            // Compute total correct from recorded answers. Persist a high score snapshot.
			const totalCorrect = Object.values(state.answers).filter(a => a && a.correct).length;
			const rec = { score: totalCorrect, total: state.questions.length, difficulty: state.difficulty, when: new Date().toISOString() };
			try { saveHighScore(rec); } catch {}
			return { ...state, status: "finished", score: totalCorrect, ...action.payload };
		}
		case "RESTART":
			return { ...initialState, difficulty: action.difficulty || state.difficulty };
		case "SET_DIFFICULTY":
			return { ...state, difficulty: action.payload };
		default:
			return state;
	}
}

export function QuizProvider({ children }) {
	const [state, dispatch] = useReducer(reducer, initialState);

    // Loads questions from API (with fallback). Why: async side-effect kept here
    // so components remain focused on rendering.
	async function loadQuestions({ amount = 10, difficulty } = {}) {
		dispatch({ type: "LOAD_START" });
		try {
			const qs = await fetchQuestions({ amount, difficulty });
			dispatch({ type: "LOAD_SUCCESS", payload: qs });
		} catch (err) {
			dispatch({ type: "LOAD_ERROR", payload: err.message || String(err) });
		}
	}

    // Record selection and derive correctness once to keep render logic simple
	function selectAnswer(qid, answer) {
		const q = state.questions.find((qq) => qq.id === qid);
		const correct = q && q.correctAnswer === answer;
		dispatch({ type: "SELECT", qid, answer, correct });
	}
	function markTimeout(qid) {
		dispatch({ type: "TIMEOUT", qid });
	}
	function next() {
		if (state.currentIndex < state.questions.length - 1) dispatch({ type: "NEXT" });
	}
	function prev() {
		if (state.currentIndex > 0) dispatch({ type: "PREV" });
	}
	function submit() {
		dispatch({ type: "SUBMIT" });
	}
	function restart(difficulty) {
		dispatch({ type: "RESTART", difficulty });
	}
	function setDifficulty(d) {
		dispatch({ type: "SET_DIFFICULTY", payload: d });
	}

	return (
		<QuizContext.Provider value={{ state, dispatch, loadQuestions, selectAnswer, markTimeout, next, prev, submit, restart, setDifficulty }}>
			{children}
		</QuizContext.Provider>
	);
}

export function useQuiz() {
	const ctx = useContext(QuizContext);
	if (!ctx) throw new Error("useQuiz must be used inside QuizProvider");
	return ctx;
}


