# Text Components

A comprehensive text component system for consistent typography throughout the app.

## Quick Start

```tsx
import { 
  Text, 
  Heading, 
  Title, 
  Subtitle, 
  BodyText, 
  Caption, 
  Label, 
  ButtonText 
} from '@/components/Text';

// Basic usage
<Text>Hello World</Text>
<Heading level={1}>Main Title</Heading>
<BodyText>Regular content</BodyText>
```

## Components

### Text (Base Component)
The main text component with full customization options.

```tsx
<Text 
  variant="body"           // heading | title | subtitle | body | caption | label | button
  size="base"              // xs | sm | base | lg | xl | 2xl | 3xl | 4xl
  weight="normal"          // light | normal | medium | semibold | bold | extrabold
  color="primary"          // primary | secondary | tertiary | success | warning | error | muted
  align="left"             // left | center | right | justify
  transform="none"         // none | uppercase | lowercase | capitalize
  decoration="none"        // none | underline | line-through
  spacing="normal"         // tight | normal | wide
>
  Your text content
</Text>
```

### Heading
For main titles with automatic sizing based on level.

```tsx
<Heading level={1}>H1 - Main Title</Heading>
<Heading level={2}>H2 - Section Title</Heading>
<Heading level={3}>H3 - Subsection Title</Heading>
<Heading level={4}>H4 - Minor Title</Heading>
<Heading level={5}>H5 - Small Title</Heading>
<Heading level={6}>H6 - Tiny Title</Heading>
```

### Title
For section headers.

```tsx
<Title>Section Title</Title>
<Title size="xl" color="primary">Custom Title</Title>
```

### Subtitle
For secondary headers.

```tsx
<Subtitle>Section Subtitle</Subtitle>
<Subtitle color="secondary">Secondary Info</Subtitle>
```

### BodyText
For regular content.

```tsx
<BodyText>This is regular body text for content.</BodyText>
<BodyText size="lg" weight="medium">Emphasized body text</BodyText>
```

### Caption
For small text and captions.

```tsx
<Caption>Small caption text</Caption>
<Caption color="secondary">Secondary caption</Caption>
```

### Label
For form labels and small headers.

```tsx
<Label>Form Label</Label>
<Label color="error">Error Label</Label>
```

### ButtonText
For button text.

```tsx
<ButtonText>Button Label</ButtonText>
<ButtonText weight="semibold">Bold Button</ButtonText>
```

## Examples

### Form Labels
```tsx
<Label>Email Address</Label>
<TextInput placeholder="Enter your email" />
<Caption color="secondary">We'll never share your email</Caption>
```

### Error Messages
```tsx
<Text color="error" size="sm">Please enter a valid email address</Text>
```

### Success Messages
```tsx
<Text color="success" weight="medium">Profile updated successfully!</Text>
```

### Section Headers
```tsx
<Heading level={2}>User Profile</Heading>
<Subtitle color="secondary">Manage your account settings</Subtitle>
```

### Content Hierarchy
```tsx
<Heading level={1}>Welcome to Our App</Heading>
<Title>Getting Started</Title>
<BodyText>Here's how to use our amazing features...</BodyText>
<Caption>Last updated: Today</Caption>
```

## Color System

The text components automatically adapt to your app's theme:

- **primary**: Main text color
- **secondary**: Secondary text color  
- **tertiary**: Tertiary text color
- **success**: Success/positive color
- **warning**: Warning/alert color
- **error**: Error/negative color
- **muted**: Muted/subtle color

## Responsive Design

Text components automatically handle:
- Dark/light mode switching
- Consistent font family (SpaceMono)
- Proper line heights
- Theme color integration

## Best Practices

1. **Use semantic components**: Choose the right component for the content type
2. **Maintain hierarchy**: Use Heading levels properly (H1 → H2 → H3)
3. **Be consistent**: Use the same text styles for similar content
4. **Consider accessibility**: Ensure sufficient color contrast
5. **Keep it simple**: Don't over-customize unless necessary 