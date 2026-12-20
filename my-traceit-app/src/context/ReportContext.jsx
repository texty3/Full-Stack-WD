import { createContext, useContext, useReducer, useEffect } from 'react'
import useFetch from '../hooks/useFetch'

export const CATEGORIES = ['Electronics', 'Accessories', 'Documents', 'Bags', 'Keys', 'Other']
const PLACES = ['Central Library', 'Bus Stand', 'City Mall', 'Railway Station', 'College Campus', 'Park']

const ReportContext = createContext(null)

const initialState = { reports: [], claims: [], loaded: false }

function reducer(state, action) {
  switch (action.type) {
    case 'LOAD':
      return state.loaded ? state : { ...state, loaded: true, reports: [...state.reports, ...action.payload] }
    case 'ADD_REPORT':
      return { ...state, reports: [action.payload, ...state.reports] }
    case 'ADD_CLAIM':
      return { ...state, claims: [...state.claims, action.payload] }
    case 'UPDATE_CLAIM': {
      const { claimId, status } = action.payload
      const target = state.claims.find((c) => c.id === claimId)
      if (!target) return state
      const claims = state.claims.map((c) => {
        if (c.id === claimId) return { ...c, status }
        // accepting one claim auto-rejects the other pending claims on that item
        if (status === 'accepted' && c.itemId === target.itemId && c.status === 'pending') return { ...c, status: 'rejected' }
        return c
      })
      const reports = status === 'accepted'
        ? state.reports.map((r) => (r.id === target.itemId ? { ...r, status: 'claimed' } : r))
        : state.reports
      return { ...state, claims, reports }
    }
    default:
      return state
  }
}

export function ReportProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState)
  const { data, loading, error } = useFetch('https://dummyjson.com/products?limit=18')

  useEffect(() => {
    if (!data?.products) return
    const items = data.products.map((p, i) => ({
      id: 'api-' + p.id,
      name: p.title,
      category: CATEGORIES[i % CATEGORIES.length],
      location: PLACES[i % PLACES.length],
      date: new Date(Date.now() - i * 2 * 86400000).toISOString().slice(0, 10),
      description: p.description,
      type: i % 2 === 0 ? 'found' : 'lost',
      status: 'open',
      ownerId: 'api',
      ownerName: 'Community',
    }))
    dispatch({ type: 'LOAD', payload: items })
  }, [data])

  const addReport = (report) => dispatch({ type: 'ADD_REPORT', payload: { ...report, id: 'r' + Date.now(), status: 'open' } })
  const addClaim = (claim) => dispatch({ type: 'ADD_CLAIM', payload: { ...claim, id: 'c' + Date.now(), status: 'pending' } })
  const updateClaim = (claimId, status) => dispatch({ type: 'UPDATE_CLAIM', payload: { claimId, status } })

  return (
    <ReportContext.Provider value={{ reports: state.reports, claims: state.claims, loading, error, addReport, addClaim, updateClaim }}>
      {children}
    </ReportContext.Provider>
  )
}

export const useReports = () => useContext(ReportContext)
