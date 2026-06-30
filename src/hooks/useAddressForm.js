import { useState, useEffect, useCallback } from 'react';
import { authApi } from '../utils/api';


export const EMPTY_ADDRESS = {
    fullName: '',
    phone: '',
    alternatePhone: '',
    pincode: '',
    city: '',
    state: '',
    fullAddress: '',
};

/**
 * Shared hook for address form state, state/city dropdowns, and pincode lookup.
 *
 * Returns:
 *   form, setForm       — current form values and setter
 *   states              — list of Indian states [{ id, name, iso2, ... }]
 *   cities              — list of cities for the selected state [{ id, name }]
 *   loadingCities       — boolean, true while fetching cities
 *   handleInput         — onChange handler for all form fields
 *   resetForm(value?)   — reset form + clear cities list
 *   loadCitiesForStateName(name) — manually trigger city fetch by state name
 */
export function useAddressForm(initialValue = EMPTY_ADDRESS) {
    const [form, setForm] = useState(initialValue);
    const [states, setStates] = useState([]);
    const [cities, setCities] = useState([]);
    const [loadingCities, setLoadingCities] = useState(false);

    // Load Indian states once
    useEffect(() => {
        authApi
            .get('/geo/countries/IN/states')
            .then(({ data }) => setStates(data.data || []))
            .catch(() => { });
    }, []);

    const fetchCities = useCallback(async (iso2) => {
        if (!iso2) { setCities([]); return; }
        setLoadingCities(true);
        try {
            const { data } = await authApi.get(`/geo/countries/IN/states/${iso2}/cities`);
            setCities(data.data || []);
        } catch {
            setCities([]);
        } finally {
            setLoadingCities(false);
        }
    }, []);

    /** Trigger city fetch by matching state display name (used for pincode / edit pre-fill). */
    const loadCitiesForStateName = useCallback(
        (stateName) => {
            if (!stateName) return;
            const matched = states.find(
                (s) => s.name.toLowerCase() === stateName.toLowerCase()
            );
            if (matched) fetchCities(matched.iso2);
        },
        [states, fetchCities]
    );
const handleInput = useCallback(
  (name, value) => {

    if (name === 'state') {
      // value = state name
      setForm((prev) => ({
        ...prev,
        state: value,
        city: '',
      }));

      const selected = states.find((s) => s.name === value);

      if (selected) {
        fetchCities(selected.iso2);
      }

      return;
    }

    // Pincode autofill
    if (name === 'pincode' && value.length === 6) {
      setForm((prev) => ({
        ...prev,
        pincode: value,
      }));

      fetch(`https://api.postalpincode.in/pincode/${value}`)
        .then((res) => res.json())
        .then((data) => {
          const result = data?.[0];

          if (
            result?.Status === 'Success' &&
            result?.PostOffice?.length > 0
          ) {
            const { District, State: stateName } =
              result.PostOffice[0];

            setForm((prev) => ({
              ...prev,
              state: stateName,
              city: District,
            }));

            const matched = states.find(
              (s) =>
                s.name.toLowerCase() ===
                stateName.toLowerCase()
            );

            if (matched) {
              fetchCities(matched.iso2);
            }
          }
        })
        .catch(() => {});

      return;
    }

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  },
  [states, fetchCities]
);
    // const handleInput = useCallback(
    //     (e) => {
    //         const { name, value } = e.target;

    //         if (name === 'state') {
    //             // value is iso2; store the display name
    //             const selected = states.find((s) => s.iso2 === value);
    //             setForm((prev) => ({ ...prev, state: selected?.name || value, city: '' }));
    //             fetchCities(value);
    //             return;
    //         }

    //         if (name === 'pincode' && value.length === 6) {
    //             setForm((prev) => ({ ...prev, pincode: value }));
    //             fetch(`https://api.postalpincode.in/pincode/${value}`)
    //                 .then((res) => res.json())
    //                 .then((data) => {
    //                     const result = data?.[0];
    //                     if (result?.Status === 'Success' && result?.PostOffice?.length > 0) {
    //                         const { District, State: stateName } = result.PostOffice[0];
    //                         const matched = states.find(
    //                             (s) => s.name.toLowerCase() === stateName.toLowerCase()
    //                         );
    //                         setForm((prev) => ({ ...prev, state: stateName, city: District }));
    //                         if (matched) fetchCities(matched.iso2);
    //                     }
    //                 })
    //                 .catch(() => { });
    //             return;
    //         }

    //         setForm((prev) => ({ ...prev, [name]: value }));
    //     },
    //     [states, fetchCities]
    // );

    const resetForm = useCallback((value = EMPTY_ADDRESS) => {
        setForm(value);
        setCities([]);
    }, []);

    return {
        form,
        setForm,
        states,
        cities,
        loadingCities,
        handleInput,
        resetForm,
        loadCitiesForStateName,
    };
}
