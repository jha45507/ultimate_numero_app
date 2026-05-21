import { useSelector } from 'react-redux';
import { selectUser } from '../store/userSlice';


/**
 * Returns currency-related info based on the user's country code.
 * Usage:
 *   const { currency, currencySymbol, isIndian, getPrice, getDiscountPrice } = useCurrency();
 *   const price = getPrice(product.price);
 *   const discountPrice = getDiscountPrice(product.discountPrice);
 */
export default function useCurrency() {
    const user = useSelector(selectUser);
    const isIndian = String(user?.countryCode) === '91';
    const currency = isIndian ? 'INR' : 'USD';
    const currencySymbol = isIndian ? '₹' : '$';

    /** Extract price value from the {INR, USD} object. Always returns a raw number. */
    const getPrice = (priceObj) => {
        if (priceObj == null) return 0;
        if (typeof priceObj === 'number') return priceObj; // backward compat
        return priceObj[currency] ?? priceObj.INR ?? 0;
    };

    /** Extract discount price value from the {INR, USD} object. Always returns a raw number. */
    const getDiscountPrice = (discountPriceObj) => {
        if (discountPriceObj == null) return 0;
        if (typeof discountPriceObj === 'number') return discountPriceObj; // backward compat
        return discountPriceObj[currency] ?? discountPriceObj.INR ?? 0;
    };

    /** Format a number for display with locale-aware formatting */
    const formatPrice = (amount) => {
        if (amount == null) return '0';
        return Number(amount).toLocaleString(isIndian ? 'en-IN' : 'en-US');
    };

    return { currency, currencySymbol, isIndian, getPrice, getDiscountPrice, formatPrice };
}