"use client"
import { useState, useEffect, useRef, useMemo } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent } from '@/components/ui/card'
import { Select } from '@/components/ui/select'

const LS_KEY = 'toolhub:unit-converter:v1'

// Unit definitions
const UNITS: Record<string, { name: string; toBase: (v: number) => number; fromBase: (v: number) => number }> = {
  // Length (base: meters)
  'm': { name: 'Meters', toBase: v => v, fromBase: v => v },
  'km': { name: 'Kilometers', toBase: v => v * 1000, fromBase: v => v / 1000 },
  'cm': { name: 'Centimeters', toBase: v => v / 100, fromBase: v => v * 100 },
  'mm': { name: 'Millimeters', toBase: v => v / 1000, fromBase: v => v * 1000 },
  'mi': { name: 'Miles', toBase: v => v * 1609.344, fromBase: v => v / 1609.344 },
  'yd': { name: 'Yards', toBase: v => v * 0.9144, fromBase: v => v / 0.9144 },
  'ft': { name: 'Feet', toBase: v => v * 0.3048, fromBase: v => v / 0.3048 },
  'in': { name: 'Inches', toBase: v => v * 0.0254, fromBase: v => v / 0.0254 },

  // Weight (base: kilograms)
  'kg': { name: 'Kilograms', toBase: v => v, fromBase: v => v },
  'g': { name: 'Grams', toBase: v => v / 1000, fromBase: v => v * 1000 },
  'mg': { name: 'Milligrams', toBase: v => v / 1000000, fromBase: v => v * 1000000 },
  'lb': { name: 'Pounds', toBase: v => v * 0.453592, fromBase: v => v / 0.453592 },
  'oz': { name: 'Ounces', toBase: v => v * 0.0283495, fromBase: v => v / 0.0283495 },
  't': { name: 'Metric Tons', toBase: v => v * 1000, fromBase: v => v / 1000 },

  // Temperature (base: celsius)
  'c': { name: 'Celsius', toBase: v => v, fromBase: v => v },
  'f': { name: 'Fahrenheit', toBase: v => (v - 32) * 5/9, fromBase: v => v * 9/5 + 32 },
  'k': { name: 'Kelvin', toBase: v => v - 273.15, fromBase: v => v + 273.15 },

  // Volume (base: liters)
  'l': { name: 'Liters', toBase: v => v, fromBase: v => v },
  'ml': { name: 'Milliliters', toBase: v => v / 1000, fromBase: v => v * 1000 },
  'gal': { name: 'Gallons (US)', toBase: v => v * 3.78541, fromBase: v => v / 3.78541 },
  'qt': { name: 'Quarts (US)', toBase: v => v * 0.946353, fromBase: v => v / 0.946353 },
  'pt': { name: 'Pints (US)', toBase: v => v * 0.473176, fromBase: v => v / 0.473176 },
  'cup': { name: 'Cups (US)', toBase: v => v * 0.236588, fromBase: v => v / 0.236588 },
  'floz': { name: 'Fluid Ounces', toBase: v => v * 0.0295735, fromBase: v => v / 0.0295735 },

  // Area (base: square meters)
  'sqm': { name: 'Square Meters', toBase: v => v, fromBase: v => v },
  'sqkm': { name: 'Square Kilometers', toBase: v => v * 1000000, fromBase: v => v / 1000000 },
  'sqmi': { name: 'Square Miles', toBase: v => v * 2589988, fromBase: v => v / 2589988 },
  'sqft': { name: 'Square Feet', toBase: v => v * 0.092903, fromBase: v => v / 0.092903 },
  'acre': { name: 'Acres', toBase: v => v * 4046.86, fromBase: v => v / 4046.86 },
  'ha': { name: 'Hectares', toBase: v => v * 10000, fromBase: v => v / 10000 },

  // Speed (base: m/s)
  'mps': { name: 'Meters/second', toBase: v => v, fromBase: v => v },
  'kmh': { name: 'Km/hour', toBase: v => v / 3.6, fromBase: v => v * 3.6 },
  'mph': { name: 'Miles/hour', toBase: v => v * 0.44704, fromBase: v => v / 0.44704 },
  'knot': { name: 'Knots', toBase: v => v * 0.514444, fromBase: v => v / 0.514444 },
  'fps': { name: 'Feet/second', toBase: v => v * 0.3048, fromBase: v => v / 0.3048 },

  // Data (base: bytes)
  'b': { name: 'Bytes', toBase: v => v, fromBase: v => v },
  'kb': { name: 'Kilobytes', toBase: v => v * 1024, fromBase: v => v / 1024 },
  'mb': { name: 'Megabytes', toBase: v => v * 1048576, fromBase: v => v / 1048576 },
  'gb': { name: 'Gigabytes', toBase: v => v * 1073741824, fromBase: v => v / 1073741824 },
  'tb': { name: 'Terabytes', toBase: v => v * 1099511627776, fromBase: v => v / 1099511627776 },
}

const CATEGORIES = [
  { id: 'length', name: 'Length', units: ['m', 'km', 'cm', 'mm', 'mi', 'yd', 'ft', 'in'] },
  { id: 'weight', name: 'Weight', units: ['kg', 'g', 'mg', 'lb', 'oz', 't'] },
  { id: 'temperature', name: 'Temperature', units: ['c', 'f', 'k'] },
  { id: 'volume', name: 'Volume', units: ['l', 'ml', 'gal', 'qt', 'pt', 'cup', 'floz'] },
  { id: 'area', name: 'Area', units: ['sqm', 'sqkm', 'sqmi', 'sqft', 'acre', 'ha'] },
  { id: 'speed', name: 'Speed', units: ['mps', 'kmh', 'mph', 'knot', 'fps'] },
  { id: 'data', name: 'Data Storage', units: ['b', 'kb', 'mb', 'gb', 'tb'] },
]

export function UnitConverter() {
  const [category, setCategory] = useState('length')
  const [value, setValue] = useState('100')
  const [fromUnit, setFromUnit] = useState('km')
  const saveTimer = useRef<number | null>(null)

  useEffect(() => {
    try {
      const saved = localStorage.getItem(LS_KEY)
      if (saved) {
        const data = JSON.parse(saved)
        setCategory(data.category ?? category)
        setValue(data.value ?? value)
        setFromUnit(data.fromUnit ?? fromUnit)
      }
    } catch {}
  }, [])

  useEffect(() => {
    if (saveTimer.current) window.clearTimeout(saveTimer.current)
    saveTimer.current = window.setTimeout(() => {
      try {
        localStorage.setItem(LS_KEY, JSON.stringify({ category, value, fromUnit }))
      } catch {}
    }, 300)
    return () => { if (saveTimer.current) window.clearTimeout(saveTimer.current) }
  }, [category, value, fromUnit])

  const currentCategory = CATEGORIES.find(c => c.id === category) || CATEGORIES[0]

  // Update fromUnit when category changes
  useEffect(() => {
    if (!currentCategory.units.includes(fromUnit)) {
      setFromUnit(currentCategory.units[0])
    }
  }, [category, currentCategory.units])

  const conversions = useMemo(() => {
    const numValue = parseFloat(value) || 0
    if (!numValue) return []

    const baseValue = UNITS[fromUnit]?.toBase(numValue) ?? numValue

    return currentCategory.units.map(unit => ({
      unit,
      name: UNITS[unit].name,
      value: UNITS[unit].fromBase(baseValue)
    }))
  }, [value, fromUnit, currentCategory.units])

  const copyValue = async (val: string) => {
    try {
      await navigator.clipboard.writeText(val)
    } catch {}
  }

  const formatValue = (v: number) => {
    if (v === 0) return '0'
    if (Math.abs(v) >= 1000000 || (Math.abs(v) < 0.0001 && v !== 0)) {
      return v.toExponential(6)
    }
    return v.toLocaleString(undefined, { maximumFractionDigits: 6 })
  }

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label className="text-sm font-medium">Category</label>
          <Select
            value={category}
            onValueChange={setCategory}
            options={CATEGORIES.map(c => ({ value: c.id, label: c.name }))}
            className="mt-1 w-full"
          />
        </div>

        <div>
          <label className="text-sm font-medium">Value</label>
          <Input
            type="number"
            value={value}
            onChange={e => setValue(e.target.value)}
            placeholder="Enter value"
            className="mt-1"
          />
        </div>

        <div>
          <label className="text-sm font-medium">From Unit</label>
          <Select
            value={fromUnit}
            onValueChange={setFromUnit}
            options={currentCategory.units.map(u => ({ value: u, label: UNITS[u].name }))}
            className="mt-1 w-full"
          />
        </div>
      </div>

      <Card>
        <CardContent className="pt-4">
          <h3 className="font-medium mb-3">Conversions</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
            {conversions.map(({ unit, name, value: convertedValue }) => (
              <div
                key={unit}
                className={`flex items-center justify-between p-3 rounded border ${
                  unit === fromUnit ? 'bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800' : 'bg-gray-50 dark:bg-gray-800 border-gray-200 dark:border-gray-700'
                }`}
              >
                <div>
                  <p className="font-medium">{formatValue(convertedValue)}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">{name} ({unit})</p>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => copyValue(formatValue(convertedValue))}
                >
                  Copy
                </Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="pt-4">
          <h3 className="font-medium mb-2">Quick Reference</h3>
          <div className="text-sm text-gray-600 dark:text-gray-300 space-y-1">
            {category === 'length' && (
              <>
                <p>1 inch = 2.54 cm</p>
                <p>1 foot = 30.48 cm</p>
                <p>1 mile = 1.609 km</p>
              </>
            )}
            {category === 'weight' && (
              <>
                <p>1 pound = 0.454 kg</p>
                <p>1 ounce = 28.35 g</p>
                <p>1 ton = 1000 kg</p>
              </>
            )}
            {category === 'temperature' && (
              <>
                <p>0C = 32F = 273.15K</p>
                <p>100C = 212F = 373.15K</p>
                <p>Formula: F = C x 9/5 + 32</p>
              </>
            )}
            {category === 'volume' && (
              <>
                <p>1 gallon = 3.785 L</p>
                <p>1 quart = 0.946 L</p>
                <p>1 cup = 236.6 mL</p>
              </>
            )}
            {category === 'area' && (
              <>
                <p>1 acre = 4047 m2</p>
                <p>1 hectare = 10000 m2</p>
                <p>1 sq mile = 2.59 km2</p>
              </>
            )}
            {category === 'speed' && (
              <>
                <p>1 mph = 1.609 km/h</p>
                <p>1 knot = 1.852 km/h</p>
                <p>1 m/s = 3.6 km/h</p>
              </>
            )}
            {category === 'data' && (
              <>
                <p>1 KB = 1024 Bytes</p>
                <p>1 MB = 1024 KB</p>
                <p>1 GB = 1024 MB</p>
              </>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
