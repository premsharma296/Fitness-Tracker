# 🎨 High-Quality Images Guide for FitTrack Pro

## Free Image Sources

Use any of these free, high-quality image services:

### 1. **Unsplash** (Recommended)
- URL: https://unsplash.com
- Search terms for fitness:
  - "fitness tracking dashboard"
  - "gym workout"
  - "running athlete"
  - "healthy lifestyle"
  - "fitness tracker app"
  - "gym equipment"
  - "yoga class"

### 2. **Pexels**
- URL: https://www.pexels.com
- Great for fitness and health imagery

### 3. **Pixabay**
- URL: https://pixabay.com
- Extensive fitness and wellness collection

### 4. **Freepik**
- URL: https://www.freepik.com
- High-quality vectors and photos

---

## Recommended Images for FitTrack

### 1. **Dashboard Hero Image** (1200x400px)
- Search: "fitness dashboard" or "health tracking"
- Used in: Login page header or dashboard banner
- Format: PNG or JPG
- File: `images/hero-fitness.jpg`

### 2. **Workout Type Icons** (100x100px each)
- Running: `images/icon-running.png`
- Cycling: `images/icon-cycling.png`
- Swimming: `images/icon-swimming.png`
- Gym: `images/icon-gym.png`
- Yoga: `images/icon-yoga.png`
- Sports: `images/icon-sports.png`

### 3. **Feature Images** (400x300px)
- Steps tracking: `images/steps.jpg`
- Calories burned: `images/calories.jpg`
- Active time: `images/active-time.jpg`
- Workout stats: `images/workouts.jpg`

### 4. **User Avatar Placeholder** (80x80px)
- File: `images/avatar-placeholder.png`
- Search: "user profile icon" or "default avatar"

---

## How to Add Images

### Method 1: Direct URL (Recommended for Quick Setup)
```html
<!-- In index.html, use direct URLs from Unsplash -->
<img src="https://images.unsplash.com/photo-XXXXX?w=400&h=300&fit=crop" alt="Fitness">
```

### Method 2: Download & Store Locally
1. Download image from any source above
2. Save to `images/` folder
3. Reference in HTML:
```html
<img src="images/hero-fitness.jpg" alt="Fitness Dashboard">
```

### Method 3: Use Placeholder Service
For testing before images are ready:
```html
<!-- Placeholder images with custom dimensions -->
<img src="https://via.placeholder.com/400x300/6366f1/ffffff?text=Fitness" alt="Fitness">
```

---

## Pre-Made Unsplash Image URLs

Here are ready-to-use images from Unsplash:

### Fitness & Tracking
```
https://images.unsplash.com/photo-1517836357463-d25ddfcbf042?w=1200&h=400&fit=crop
(Fitness tracker watch)

https://images.unsplash.com/photo-1552738323-2d9d8f7f3e7e?w=400&h=300&fit=crop
(Runner with watch)

https://images.unsplash.com/photo-1595707802297-48d82b248ef2?w=400&h=300&fit=crop
(Fitness tracking chart)
```

### Gym & Workouts
```
https://images.unsplash.com/photo-1517836357463-d25ddfcbf042?w=400&h=300&fit=crop
(Gym equipment)

https://images.unsplash.com/photo-1505228395891-9a51e7e86e81?w=400&h=300&fit=crop
(Woman at gym)

https://images.unsplash.com/photo-1552821206-15b82a7b8e34?w=400&h=300&fit=crop
(Running on treadmill)
```

### Wellness
```
https://images.unsplash.com/photo-1506329507a5-753556d0d4c5?w=400&h=300&fit=crop
(Yoga)

https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=300&fit=crop
(Healthy lifestyle)

https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop
(Default user avatar)
```

---

## Where to Use Images in App

### 1. **Login Page**
- Add hero banner above login form
- Add motivational background image

### 2. **Dashboard**
- Add stat card backgrounds
- Add workout type icons
- Add user profile avatar

### 3. **Workouts Tab**
- Add workout type images
- Add intensity level badges with colors

### 4. **Progress Tab**
- Add achievement badges
- Add progress visualization

### 5. **User Profile** (Future feature)
- Add user avatar
- Add profile background

---

## Quick Implementation Example

### Add to HTML (index.html):

```html
<!-- Hero Image on Login Page -->
<div class="hero-image">
    <img src="https://images.unsplash.com/photo-1517836357463-d25ddfcbf042?w=1200&h=400&fit=crop" 
         alt="FitTrack Pro">
</div>

<!-- Stat Cards with Images -->
<div class="stat-card stat-card-1">
    <img src="images/steps.jpg" class="stat-background" alt="Steps">
    <svg class="stat-icon" viewBox="0 0 100 100">
        <use href="#icon-steps"></use>
    </svg>
    <div class="stat-info">
        <h4>Total Steps</h4>
        <p class="stat-value" id="steps">0</p>
    </div>
</div>
```

### Add to CSS (style.css):

```css
.hero-image {
    width: 100%;
    height: 300px;
    overflow: hidden;
    border-radius: 10px;
    margin-bottom: 20px;
}

.hero-image img {
    width: 100%;
    height: 100%;
    object-fit: cover;
}

.stat-background {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    opacity: 0.1;
    z-index: 0;
}

.stat-card {
    position: relative;
}

.stat-card > * {
    position: relative;
    z-index: 1;
}
```

---

## File Structure After Adding Images

```
project/
├── images/
│   ├── hero-fitness.jpg
│   ├── steps.jpg
│   ├── calories.jpg
│   ├── active-time.jpg
│   ├── workouts.jpg
│   ├── icon-running.png
│   ├── icon-cycling.png
│   ├── icon-swimming.png
│   ├── icon-gym.png
│   ├── icon-yoga.png
│   ├── icon-sports.png
│   └── avatar-placeholder.png
├── index.html
├── style.css
├── script.js
└── ...
```

---

## Image Optimization Tips

1. **File Size**: Keep images under 200KB
2. **Dimensions**: Use appropriate sizes (don't resize large images to small)
3. **Format**: Use JPG for photos, PNG for graphics
4. **Lazy Loading**: Add `loading="lazy"` to img tags
5. **Alt Text**: Always include descriptive alt text

---

## Quick Commands to Download Images

Using `curl` to download images to the images folder:

```bash
# Download hero image
curl -o images/hero-fitness.jpg "https://images.unsplash.com/photo-1517836357463-d25ddfcbf042?w=1200&h=400&fit=crop"

# Download steps image
curl -o images/steps.jpg "https://images.unsplash.com/photo-1552821206-15b82a7b8e34?w=400&h=300&fit=crop"

# Download calories image
curl -o images/calories.jpg "https://images.unsplash.com/photo-1505228395891-9a51e7e86e81?w=400&h=300&fit=crop"

# Download active time image
curl -o images/active-time.jpg "https://images.unsplash.com/photo-1506329507a5-753556d0d4c5?w=400&h=300&fit=crop"
```

---

## Pro Tips

1. **Use CSS Filters**: Add brightness, blur, or overlay to images
   ```css
   img {
       filter: brightness(0.8) saturate(1.2);
   }
   ```

2. **Background Images**: Use in CSS instead of HTML for flexible sizing
   ```css
   .card {
       background-image: url('images/bg.jpg');
       background-size: cover;
       background-position: center;
   }
   ```

3. **Gradient Overlays**: Improve text readability over images
   ```css
   .card {
       background: linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.3)), 
                   url('images/bg.jpg');
   }
   ```

4. **Responsive Images**: Use srcset for different screen sizes
   ```html
   <img src="images/hero-fitness.jpg"
        srcset="images/hero-fitness-small.jpg 600w,
                images/hero-fitness-large.jpg 1200w"
        alt="Fitness">
   ```

---

## Next Steps

1. Choose images from sources above
2. Download and save to `images/` folder
3. Update HTML to reference images
4. Add CSS styling for image display
5. Test on mobile and desktop
6. Optimize image sizes

---

**Enjoy enhancing your FitTrack Pro with beautiful images! 🎨**
