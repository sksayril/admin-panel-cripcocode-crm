export const getThemeClasses = (isDark: boolean) => ({
  // Backgrounds
  bgCard: isDark ? 'bg-gray-800' : 'bg-white',
  bgHover: isDark ? 'hover:bg-gray-700' : 'hover:bg-gray-50',
  
  // Borders
  border: isDark ? 'border-gray-700' : 'border-gray-200',
  borderInput: isDark ? 'border-gray-600' : 'border-gray-300',
  
  // Text
  textPrimary: isDark ? 'text-gray-100' : 'text-gray-900',
  textSecondary: isDark ? 'text-gray-400' : 'text-gray-500',
  textTertiary: isDark ? 'text-gray-500' : 'text-gray-600',
  
  // Input
  inputBg: isDark ? 'bg-gray-700' : 'bg-white',
  inputText: isDark ? 'text-gray-100' : 'text-gray-900',
  inputPlaceholder: isDark ? 'placeholder-gray-400' : 'placeholder-gray-500',
});

