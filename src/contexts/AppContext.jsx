import React, { createContext, useReducer, useEffect } from 'react';
import { ActionTypes } from '../constants/actionTypes';

// 초기 상태
const initialState = {
  // 사용자 관련
  user: null,
  isAuthenticated: false,
  userRole: null,
  
  // 애플리케이션 상태
  theme: 'light',
  language: 'ko',
  isLoading: false,
  
  // 대여 관련
  rentals: [],
  selectedRental: null,
  
  // 알림 관련
  notifications: [],
  toasts: [],
  
  // UI 상태
  modals: {},
  sidebarOpen: false,
  
  // 에러 처리
  errors: [],
};

// 리듀서 함수
const appReducer = (state, action) => {
  switch (action.type) {
    case ActionTypes.SET_USER:
      return { ...state, user: action.payload };
      
    case ActionTypes.SET_AUTH:
      return { ...state, isAuthenticated: action.payload };
      
    case ActionTypes.SET_USER_ROLE:
      return { ...state, userRole: action.payload };
      
    case ActionTypes.LOGOUT:
      return { 
        ...state, 
        user: null, 
        isAuthenticated: false, 
        userRole: null 
      };
      
    case ActionTypes.SET_THEME:
      return { ...state, theme: action.payload };
      
    case ActionTypes.SET_LANGUAGE:
      return { ...state, language: action.payload };
      
    case ActionTypes.SET_LOADING:
      return { ...state, isLoading: action.payload };
      
    case ActionTypes.SET_RENTALS:
      return { ...state, rentals: action.payload };
      
    case ActionTypes.ADD_RENTAL:
      return { 
        ...state, 
        rentals: [...state.rentals, action.payload] 
      };
      
    case ActionTypes.UPDATE_RENTAL:
      return {
        ...state,
        rentals: state.rentals.map(rental =>
          rental.id === action.payload.id 
            ? { ...rental, ...action.payload.updates }
            : rental
        )
      };
      
    case ActionTypes.DELETE_RENTAL:
      return {
        ...state,
        rentals: state.rentals.filter(rental => rental.id !== action.payload)
      };
      
    case ActionTypes.SELECT_RENTAL:
      return { ...state, selectedRental: action.payload };
      
    case ActionTypes.ADD_NOTIFICATION:
      return {
        ...state,
        notifications: [...state.notifications, {
          id: Date.now(),
          ...action.payload,
          timestamp: new Date()
        }]
      };
      
    case ActionTypes.REMOVE_NOTIFICATION:
      return {
        ...state,
        notifications: state.notifications.filter(n => n.id !== action.payload)
      };
      
    case ActionTypes.CLEAR_NOTIFICATIONS:
      return { ...state, notifications: [] };
      
    case ActionTypes.ADD_TOAST:
      return {
        ...state,
        toasts: [...state.toasts, {
          id: Date.now(),
          ...action.payload
        }]
      };
      
    case ActionTypes.REMOVE_TOAST:
      return {
        ...state,
        toasts: state.toasts.filter(t => t.id !== action.payload)
      };
      
    case ActionTypes.TOGGLE_MODAL:
      return {
        ...state,
        modals: {
          ...state.modals,
          [action.payload.name]: action.payload.isOpen
        }
      };
      
    case ActionTypes.TOGGLE_SIDEBAR:
      return { ...state, sidebarOpen: !state.sidebarOpen };
      
    case ActionTypes.ADD_ERROR:
      return {
        ...state,
        errors: [...state.errors, {
          id: Date.now(),
          ...action.payload,
          timestamp: new Date()
        }]
      };
      
    case ActionTypes.REMOVE_ERROR:
      return {
        ...state,
        errors: state.errors.filter(e => e.id !== action.payload)
      };
      
    case ActionTypes.CLEAR_ERRORS:
      return { ...state, errors: [] };
      
    default:
      return state;
  }
};

// Context 생성
const AppContext = createContext();

// Provider 컴포넌트
export const AppProvider = ({ children }) => {
  const [state, dispatch] = useReducer(appReducer, initialState);
  
  // 로컬 스토리지에서 테마 불러오기
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
      dispatch({ type: ActionTypes.SET_THEME, payload: savedTheme });
    }
  }, []);
  
  // 테마 변경 시 로컬 스토리지에 저장
  useEffect(() => {
    localStorage.setItem('theme', state.theme);
    if (state.theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [state.theme]);
  
  const value = {
    state,
    dispatch,
    // 편의 함수들
    setUser: (user) => dispatch({ type: ActionTypes.SET_USER, payload: user }),
    setAuth: (isAuth) => dispatch({ type: ActionTypes.SET_AUTH, payload: isAuth }),
    setTheme: (theme) => dispatch({ type: ActionTypes.SET_THEME, payload: theme }),
    setLoading: (loading) => dispatch({ type: ActionTypes.SET_LOADING, payload: loading }),
    addNotification: (notification) => dispatch({ type: ActionTypes.ADD_NOTIFICATION, payload: notification }),
    addToast: (toast) => dispatch({ type: ActionTypes.ADD_TOAST, payload: toast }),
    removeToast: (id) => dispatch({ type: ActionTypes.REMOVE_TOAST, payload: id }),
    toggleModal: (name, isOpen) => dispatch({ type: ActionTypes.TOGGLE_MODAL, payload: { name, isOpen } }),
    addError: (error) => dispatch({ type: ActionTypes.ADD_ERROR, payload: error }),
  };
  
  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
};

export default AppContext;