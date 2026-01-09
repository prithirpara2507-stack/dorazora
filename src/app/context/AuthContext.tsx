import React, { createContext, useContext, useState, ReactNode } from 'react';

interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  addresses: Address[];
  orders: Order[];
}

interface Address {
  id: string;
  name: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  isDefault: boolean;
}

interface Order {
  id: string;
  date: string;
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  items: any[];
  total: number;
  shippingAddress: Address;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => void;
  signup: (name: string, email: string, password: string, phone: string) => void;
  logout: () => void;
  updateProfile: (data: Partial<User>) => void;
  addAddress: (address: Omit<Address, 'id'>) => void;
  updateAddress: (id: string, address: Partial<Address>) => void;
  deleteAddress: (id: string) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  const login = (email: string, password: string) => {
    // Mock login - in real app, this would make API call
    setUser({
      id: '1',
      name: 'Sarah Johnson',
      email: email,
      phone: '+1 234 567 8900',
      addresses: [
        {
          id: '1',
          name: 'Sarah Johnson',
          phone: '+1 234 567 8900',
          address: '123 Sunshine Street, Apartment 4B',
          city: 'New York',
          state: 'NY',
          pincode: '10001',
          isDefault: true
        }
      ],
      orders: [
        {
          id: 'ORD001',
          date: '2026-01-03',
          status: 'delivered',
          items: [],
          total: 2499,
          shippingAddress: {
            id: '1',
            name: 'Sarah Johnson',
            phone: '+1 234 567 8900',
            address: '123 Sunshine Street, Apartment 4B',
            city: 'New York',
            state: 'NY',
            pincode: '10001',
            isDefault: true
          }
        },
        {
          id: 'ORD002',
          date: '2025-12-28',
          status: 'shipped',
          items: [],
          total: 1799,
          shippingAddress: {
            id: '1',
            name: 'Sarah Johnson',
            phone: '+1 234 567 8900',
            address: '123 Sunshine Street, Apartment 4B',
            city: 'New York',
            state: 'NY',
            pincode: '10001',
            isDefault: true
          }
        }
      ]
    });
  };

  const signup = (name: string, email: string, password: string, phone: string) => {
    // Mock signup
    setUser({
      id: Date.now().toString(),
      name,
      email,
      phone,
      addresses: [],
      orders: []
    });
  };

  const logout = () => {
    setUser(null);
  };

  const updateProfile = (data: Partial<User>) => {
    if (user) {
      setUser({ ...user, ...data });
    }
  };

  const addAddress = (address: Omit<Address, 'id'>) => {
    if (user) {
      const newAddress = {
        ...address,
        id: Date.now().toString()
      };
      setUser({
        ...user,
        addresses: [...user.addresses, newAddress]
      });
    }
  };

  const updateAddress = (id: string, address: Partial<Address>) => {
    if (user) {
      setUser({
        ...user,
        addresses: user.addresses.map(addr =>
          addr.id === id ? { ...addr, ...address } : addr
        )
      });
    }
  };

  const deleteAddress = (id: string) => {
    if (user) {
      setUser({
        ...user,
        addresses: user.addresses.filter(addr => addr.id !== id)
      });
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        signup,
        logout,
        updateProfile,
        addAddress,
        updateAddress,
        deleteAddress
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
