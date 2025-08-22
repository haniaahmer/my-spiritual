import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { RotateCcw, Save, Plus, Minus, Trash2, ChevronDown, Search, PlusCircle } from "lucide-react";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import {
  fetchZikrs,
  addZikr,
  incrementZikr,
  decrementZikr,
  resetZikr,
  saveZikr,
  deleteZikr,
  fetchTotalToday,
  setSearchTerm,
  clearError,
} from "../store/slices/zikrSlice";

export function DhikrCounter() {
  const dispatch = useAppDispatch();
  const { zikrs, totalToday, loading, error, searchTerm } = useAppSelector(
    (state) => state.zikr
  );
  
  const [newZikr, setNewZikr] = useState("");
  const [selectedZikrId, setSelectedZikrId] = useState<string>("");
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [showAddForm, setShowAddForm] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Fetch zikrs and total on component mount
  useEffect(() => {
    dispatch(fetchZikrs());
    dispatch(fetchTotalToday());
  }, [dispatch]);

  // Clear error after 5 seconds
  useEffect(() => {
    if (error) {
      const timer = setTimeout(() => {
        dispatch(clearError());
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [error, dispatch]);

  // Auto-select first zikr if available
  useEffect(() => {
    if (zikrs.length > 0 && !selectedZikrId) {
      setSelectedZikrId(zikrs[0]._id);
    }
  }, [zikrs, selectedZikrId]);

  // Click outside handler
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleAddZikr = async () => {
    if (!newZikr.trim()) return;
    
    try {
      await dispatch(addZikr(newZikr.trim())).unwrap();
      setNewZikr("");
      setShowAddForm(false);
    } catch (error) {
      console.error("Failed to add zikr:", error);
    }
  };

  const handleIncrement = async () => {
    if (!selectedZikrId) return;
    try {
      await dispatch(incrementZikr(selectedZikrId)).unwrap();
    } catch (error) {
      console.error("Failed to increment zikr:", error);
    }
  };

  const handleDecrement = async () => {
    if (!selectedZikrId) return;
    try {
      await dispatch(decrementZikr(selectedZikrId)).unwrap();
    } catch (error) {
      console.error("Failed to decrement zikr:", error);
    }
  };

  const handleReset = async () => {
    if (!selectedZikrId) return;
    try {
      await dispatch(resetZikr(selectedZikrId)).unwrap();
    } catch (error) {
      console.error("Failed to reset zikr:", error);
    }
  };

  const handleSave = async () => {
    if (!selectedZikrId) return;
    try {
      await dispatch(saveZikr(selectedZikrId)).unwrap();
    } catch (error) {
      console.error("Failed to save zikr:", error);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await dispatch(deleteZikr(id)).unwrap();
      if (id === selectedZikrId && zikrs.length > 1) {
        const remainingZikrs = zikrs.filter(z => z._id !== id);
        if (remainingZikrs.length > 0) {
          setSelectedZikrId(remainingZikrs[0]._id);
        } else {
          setSelectedZikrId("");
        }
      }
    } catch (error) {
      console.error("Failed to delete zikr:", error);
    }
  };

  const selectedZikr = zikrs.find(z => z._id === selectedZikrId);
  const filteredZikrs = zikrs.filter((zikr) =>
    zikr.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading && zikrs.length === 0) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-lg">Loading zikrs...</div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Error Display */}
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
          {error}
        </div>
      )}

      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Zikr Counter</h1>
          <p className="text-gray-600 mt-1">Track your daily remembrance</p>
        </div>
        
        <Button
          onClick={() => setShowAddForm(!showAddForm)}
          className="bg-green-600 hover:bg-green-700 text-white"
        >
          <PlusCircle className="w-4 h-4 mr-2" />
          Add Zikr
        </Button>
      </div>

      {/* Add Form */}
      {showAddForm && (
        <Card className="border-2 border-dashed border-gray-200">
          <CardContent className="p-6">
            <div className="flex flex-col sm:flex-row gap-3">
              <input
                value={newZikr}
                onChange={(e) => setNewZikr(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleAddZikr()}
                placeholder="Enter zikr name"
                className="flex-1 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                disabled={loading}
              />
              <div className="flex gap-2">
                <Button onClick={handleAddZikr} disabled={loading || !newZikr.trim()}>
                  {loading ? "Adding..." : "Add"}
                </Button>
                <Button variant="outline" onClick={() => setShowAddForm(false)}>
                  Cancel
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Search and Dropdown */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => dispatch(setSearchTerm(e.target.value))}
            placeholder="Search zikrs..."
            className="w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
          />
        </div>

        <div className="relative" ref={dropdownRef}>
          <button
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            className="w-full flex items-center justify-between px-4 py-2 border rounded-lg bg-white hover:bg-gray-50 focus:ring-2 focus:ring-green-500 focus:border-transparent"
            disabled={loading}
          >
            <span className="text-left">
              {selectedZikr ? selectedZikr.name : "Select a zikr"}
            </span>
            <ChevronDown className={`w-4 h-4 transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`} />
          </button>
          
          {isDropdownOpen && (
            <div className="absolute top-full left-0 right-0 mt-1 bg-white border rounded-lg shadow-lg z-10 max-h-60 overflow-y-auto">
              {filteredZikrs.map((zikr) => (
                <div
                  key={zikr._id}
                  className="flex items-center justify-between px-4 py-2 hover:bg-gray-50 cursor-pointer"
                  onClick={() => {
                    setSelectedZikrId(zikr._id);
                    setIsDropdownOpen(false);
                  }}
                >
                  <span className="flex-1 text-left">{zikr.name}</span>
                  <Button
                    size="sm"
                    variant="ghost"
                    className="text-red-500 hover:text-red-700"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDelete(zikr._id);
                    }}
                    disabled={loading}
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              ))}
              {filteredZikrs.length === 0 && (
                <div className="px-4 py-2 text-gray-500 text-center">
                  No zikrs found
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Main Counter */}
      {selectedZikr ? (
        <Card className="bg-gradient-to-br from-green-50 to-emerald-50">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl font-bold">{selectedZikr.name}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Counter Circle */}
            <div className="text-center">
              <button
                onClick={handleIncrement}
                className="w-32 h-32 mx-auto bg-gradient-to-br from-green-500 to-emerald-600 text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-105 flex items-center justify-center text-4xl font-bold"
                disabled={loading}
              >
                {selectedZikr.count}
              </button>
            </div>

            {/* Progress */}
            <div className="space-y-2">
              <div className="flex justify-between text-sm text-gray-600">
                <span>Progress</span>
                <span>{Math.min(100, (selectedZikr.count / 100) * 100).toFixed(1)}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-gradient-to-r from-green-500 to-emerald-600 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${Math.min(100, (selectedZikr.count / 100) * 100)}%` }}
                />
              </div>
            </div>

            {/* Controls */}
            <div className="flex flex-wrap justify-center gap-3">
              <Button variant="outline" onClick={handleDecrement} disabled={loading}>
                <Minus className="w-5 h-5" />
              </Button>
              <Button variant="outline" onClick={handleReset} disabled={loading}>
                <RotateCcw className="w-5 h-5 mr-2" />
                Reset
              </Button>
              <Button
                onClick={handleSave}
                disabled={selectedZikr.count === 0 || loading}
                className="bg-green-600 hover:bg-green-700 text-white"
              >
                <Save className="w-5 h-5 mr-2" />
                Save
              </Button>
              <Button onClick={handleIncrement} disabled={loading} className="bg-green-600 hover:bg-green-700 text-white">
                <Plus className="w-5 h-5" />
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 pt-4">
              <div className="text-center p-4 bg-white rounded-lg shadow-sm">
                <div className="text-2xl font-bold text-green-600">{selectedZikr.count}</div>
                <div className="text-sm text-gray-600">Current</div>
              </div>
              <div className="text-center p-4 bg-white rounded-lg shadow-sm">
                <div className="text-2xl font-bold text-yellow-600">
                  {selectedZikr.savedCounts.reduce((a, b) => a + b, 0)}
                </div>
                <div className="text-sm text-gray-600">Saved</div>
              </div>
              <div className="text-center p-4 bg-white rounded-lg shadow-sm">
                <div className="text-2xl font-bold text-emerald-600">
                  {selectedZikr.savedCounts.length}
                </div>
                <div className="text-sm text-gray-600">Sessions</div>
              </div>
            </div>
          </CardContent>
        </Card>
      ) : (
        <Card className="text-center p-8 bg-gray-50 border-dashed border-2">
          <div className="text-gray-500">
            <div className="text-6xl mb-4">📿</div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No Zikr Selected</h3>
            <p className="text-gray-600">Select a zikr from the dropdown above</p>
          </div>
        </Card>
      )}

      {/* Empty State */}
      {zikrs.length === 0 && !loading && (
        <Card className="text-center p-8 bg-gray-50 border-dashed border-2">
          <div className="text-gray-500">
            <div className="text-6xl mb-4">🕌</div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No Zikrs Yet</h3>
            <p className="text-gray-600 mb-4">Add your first zikr to start</p>
            <Button onClick={() => setShowAddForm(true)} className="bg-green-600 hover:bg-green-700 text-white">
              <PlusCircle className="w-4 h-4 mr-2" />
              Add Your First Zikr
            </Button>
          </div>
        </Card>
      )}
    </div>
  );
}
