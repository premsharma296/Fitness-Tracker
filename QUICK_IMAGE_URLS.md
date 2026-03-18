# Quick Image URLs Reference

## Pre-Integrated Images (Already in HTML)

### Login Page Hero
```html
<img src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600&q=80" alt="Fitness motivation">
```

### Dashboard Hero  
```html
<img src="https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=1000&q=80" alt="Fitness workout">
```

---

## Workout Type Images (Ready to Use)

### Running
```html
<img class="workout-thumbnail" src="https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=80&h=80&fit=crop">
```

### Cycling
```html
<img class="workout-thumbnail" src="https://images.unsplash.com/photo-1487215078519-e21cc028cb29?w=80&h=80&fit=crop">
```

### Swimming
```html
<img class="workout-thumbnail" src="https://images.unsplash.com/photo-1530549387789-4c1017266635?w=80&h=80&fit=crop">
```

### Gym/Strength
```html
<img class="workout-thumbnail" src="https://images.unsplash.com/photo-1517836357463-d25ddfcbf042?w=80&h=80&fit=crop">
```

### Yoga
```html
<img class="workout-thumbnail" src="https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=80&h=80&fit=crop">
```

### Sports
```html
<img class="workout-thumbnail" src="https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=80&h=80&fit=crop">
```

---

## Alternative Hero Images

### Login Alternatives
- Yoga: `https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=600&q=80`
- Running: `https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600&q=80`
- Water Sports: `https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600&q=80`

### Dashboard Alternatives
- Home Workout: `https://images.unsplash.com/photo-1517836357463-d25ddfcbf042?w=1000&q=80`
- Strength: `https://images.unsplash.com/photo-1552821206-ed29f21c5f3b?w=1000&q=80`
- Cardio: `https://images.unsplash.com/photo-1535473566933-d07d4b6299d1?w=1000&q=80`

---

## Stat Card Backgrounds (Subtle, Low Quality)
- Energy: `https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=200&q=20`
- Health: `https://images.unsplash.com/photo-1506795778202-cad84cf45f1d?w=200&q=20`
- Achievement: `https://images.unsplash.com/photo-1518611505868-a37f8ea5f5fe?w=200&q=20`
- Motivation: `https://images.unsplash.com/photo-1552821206-ed29f21c5f3b?w=200&q=20`

---

## User Avatars
- Placeholder: `https://i.pravatar.cc/100?img=1`
- Alternative 1: `https://i.pravatar.cc/100?img=2`
- Alternative 2: `https://i.pravatar.cc/100?img=3`

---

## CSS Classes for Images

All image elements can use these ready-made CSS classes:

```css
.hero-image { }           /* Hero banner with fade animation */
.image-container { }      /* Generic image wrapper */
.image-overlay { }        /* Hover overlay effect */
.stat-background { }      /* Faded background for stat cards */
.user-avatar { }          /* Circular 60px avatar */
.user-avatar-large { }    /* Circular 100px avatar */
.workout-image { }        /* 60x60px workout icon */
.workout-thumbnail { }    /* 80x80px workout image */
.image-placeholder { }    /* Loading skeleton */
```

---

## Download Commands

```bash
# Create directories
mkdir -p images/hero images/workouts images/avatars

# Hero images
curl -o images/hero/login.jpg "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600&q=80"
curl -o images/hero/dashboard.jpg "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=1000&q=80"

# Workout images
curl -o images/workouts/running.jpg "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=80&h=80&fit=crop"
curl -o images/workouts/cycling.jpg "https://images.unsplash.com/photo-1487215078519-e21cc028cb29?w=80&h=80&fit=crop"
curl -o images/workouts/swimming.jpg "https://images.unsplash.com/photo-1530549387789-4c1017266635?w=80&h=80&fit=crop"
curl -o images/workouts/gym.jpg "https://images.unsplash.com/photo-1517836357463-d25ddfcbf042?w=80&h=80&fit=crop"
curl -o images/workouts/yoga.jpg "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=80&h=80&fit=crop"
curl -o images/workouts/sports.jpg "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=80&h=80&fit=crop"
```

---

## Current Status

✅ **Implemented**
- Login page hero banner
- Dashboard hero banner  
- Responsive image CSS
- Hover effects & animations
- Lazy loading support

🔄 **Ready to Add**
- Workout type images in workout selection
- Stat card background images
- User avatar upload/display
- Achievement badges

---

## How to Use

1. **Direct URLs**: Copy any URL above into an `<img src="...">` tag
2. **Local Hosting**: Download images using curl commands
3. **CSS**: Apply image classes from list above
4. **Responsive**: All images scale automatically on mobile/tablet
5. **Performance**: URLs are already optimized (600px-1000px width, q=80)

All images are from Unsplash (free, no attribution required).
