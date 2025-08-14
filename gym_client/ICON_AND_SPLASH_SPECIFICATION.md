# 🏋️ GYM TRACKER - ICON & SPLASH SCREEN SPECIFICATION

## 📱 **APP ICON SPECIFICATIONS**

### **Main App Icon (icon.png)**
- **Size**: 1024x1024px (App Store requirement)
- **Design**: 
  - **Primary Element**: Bold, muscular dumbbell or barbell icon
  - **Background**: Gradient from deep red (#dc2626) to dark gray (#1f2937)
  - **Style**: Modern, minimalist, masculine design
  - **Border**: Rounded corners with subtle shadow
  - **Color Scheme**: Use our app's primary colors (red, gray, black)

### **Adaptive Icon (adaptive-icon.png)**
- **Size**: 1024x1024px
- **Foreground**: Same dumbbell/barbell icon as main icon
- **Background**: Solid dark gray (#1f2937) or gradient
- **Shape**: Android adaptive icon shape (squircle)
- **Padding**: Ensure icon is properly centered with safe margins

### **Favicon (favicon.png)**
- **Size**: 32x32px
- **Design**: Simplified version of main icon
- **Format**: PNG with transparency support
- **Use**: Web version of the app

---

## 🌅 **SPLASH SCREEN SPECIFICATIONS**

### **Splash Icon (splash-icon.png)**
- **Size**: 200x200px (as specified in app.json)
- **Design**: 
  - **Primary Element**: Large, bold dumbbell or barbell icon
  - **Background**: Transparent or white
  - **Style**: Clean, simple, easily recognizable
  - **Color**: Use app's primary red (#dc2626)

### **Splash Screen Background**
- **Color**: White (#ffffff) as specified in app.json
- **Layout**: Centered icon with app name below
- **Typography**: Bold, masculine font for "GYM TRACKER"
- **Animation**: Subtle fade-in effect (if possible)

---

## 🎨 **DESIGN GUIDELINES**

### **Color Palette**
- **Primary Red**: #dc2626 (from our theme)
- **Dark Gray**: #1f2937 (from our theme)
- **Accent Colors**: #ea580c (orange), #ca8a04 (yellow)
- **Background**: #ffffff (white) for splash, gradients for icons

### **Icon Style**
- **Weight**: Heavy, bold lines
- **Corners**: Rounded but not overly soft
- **Shadows**: Subtle depth for modern feel
- **Simplicity**: Clean, recognizable at small sizes

### **Fitness Elements to Consider**
- **Dumbbells**: Classic fitness symbol
- **Barbells**: Strength training representation
- **Muscle silhouettes**: Abstract, modern approach
- **Fist/Strength symbols**: Power and determination
- **Geometric shapes**: Modern, tech-forward feel

---

## 📋 **IMPLEMENTATION CHECKLIST**

### **Icon Creation**
- [ ] Design main app icon (1024x1024px)
- [ ] Create adaptive icon for Android
- [ ] Design favicon for web
- [ ] Ensure all icons follow design guidelines
- [ ] Test icons at various sizes

### **Splash Screen**
- [ ] Design splash icon (200x200px)
- [ ] Create splash screen layout
- [ ] Test on different device sizes
- [ ] Ensure proper centering and scaling

### **Integration**
- [ ] Replace existing icon files
- [ ] Update app.json if needed
- [ ] Test on both iOS and Android
- [ ] Verify splash screen timing

---

## 🔧 **TECHNICAL REQUIREMENTS**

### **File Formats**
- **Icons**: PNG with transparency support
- **Splash**: PNG, optimized for size
- **Quality**: High resolution for app store

### **Platform Specifics**
- **iOS**: App icon, splash screen
- **Android**: Adaptive icon, splash screen
- **Web**: Favicon, splash screen

### **Performance**
- **File sizes**: Optimize for fast loading
- **Memory**: Efficient image formats
- **Scaling**: Proper resolution for all devices

---

## 📱 **TESTING CHECKLIST**

### **Icon Testing**
- [ ] Test on iOS simulator
- [ ] Test on Android emulator
- [ ] Verify app store preview
- [ ] Check home screen appearance

### **Splash Screen Testing**
- [ ] Test launch timing
- [ ] Verify centering on different devices
- [ ] Check color accuracy
- [ ] Test orientation changes

---

## 🎯 **NEXT STEPS**

1. **Design Phase**: Create the actual icon designs
2. **Implementation**: Replace existing files
3. **Testing**: Verify on all platforms
4. **Documentation**: Update this specification with final results

---

**Note**: This specification provides the design requirements. The actual icon creation will need to be done by a designer or using design tools like Figma, Sketch, or Adobe Illustrator.
