# Image Guide for Elysian Restaurant Template

This document outlines all the image placeholders in the template and provides specifications for the images you should add.

## Image Directory Structure

All images should be placed in the `/public/images/` directory. The following files are referenced in the code:

```
public/
└── images/
    ├── hero-background.jpg
    ├── about-restaurant.jpg
    ├── menu-starters.jpg
    ├── menu-mains.jpg
    ├── menu-desserts.jpg
    ├── experience-chefs-table.jpg
    ├── experience-wine-pairing.jpg
    └── experience-private-dining.jpg
```

## Required Images and Specifications

### 1. Hero Section
**File:** `hero-background.jpg`
- **Dimensions:** 1920x1080px (minimum)
- **Aspect Ratio:** 16:9
- **Description:** Main hero background image
- **Suggested Content:** 
  - Restaurant interior with dramatic lighting
  - Elegant dining room
  - Signature dish in artistic presentation
  - Chef in action
- **Notes:** This image will have a dark overlay and gradient applied, so choose something with good contrast

### 2. About Section
**File:** `about-restaurant.jpg`
- **Dimensions:** 800x1000px (minimum)
- **Aspect Ratio:** 4:5 (portrait orientation)
- **Description:** Restaurant showcase image for the About section
- **Suggested Content:**
  - Dining room interior
  - Bar area
  - Table settings
  - Architectural details
- **Notes:** This is a portrait-oriented image that will be displayed prominently

### 3. Menu Section - Starters
**File:** `menu-starters.jpg`
- **Dimensions:** 600x400px (minimum)
- **Aspect Ratio:** 3:2
- **Description:** Representative image for the Starters menu category
- **Suggested Content:**
  - Beautiful plated appetizer
  - Charcuterie board
  - Elegant first course
  - Colorful small plates
- **Notes:** Should look appetizing and sophisticated

### 4. Menu Section - Mains
**File:** `menu-mains.jpg`
- **Dimensions:** 600x400px (minimum)
- **Aspect Ratio:** 3:2
- **Description:** Representative image for the Mains menu category
- **Suggested Content:**
  - Beautifully plated main course
  - Steak, fish, or signature dish
  - Elegant protein with garnish
  - Restaurant's signature entrée
- **Notes:** Should showcase culinary artistry

### 5. Menu Section - Desserts
**File:** `menu-desserts.jpg`
- **Dimensions:** 600x400px (minimum)
- **Aspect Ratio:** 3:2
- **Description:** Representative image for the Desserts menu category
- **Suggested Content:**
  - Artistic dessert presentation
  - Chocolate creation
  - Pastry with artistic plating
  - Sweet finale dish
- **Notes:** Should look indulgent and visually striking

### 6. Experience - Chef's Table
**File:** `experience-chefs-table.jpg`
- **Dimensions:** 600x500px (minimum)
- **Aspect Ratio:** 6:5
- **Description:** Chef's table experience
- **Suggested Content:**
  - Chef preparing food
  - Behind-the-scenes kitchen view
  - Intimate dining setup near kitchen
  - Chef interacting with guests
- **Notes:** Should convey exclusivity and expertise

### 7. Experience - Wine Pairing
**File:** `experience-wine-pairing.jpg`
- **Dimensions:** 600x500px (minimum)
- **Aspect Ratio:** 6:5
- **Description:** Wine pairing experience
- **Suggested Content:**
  - Wine bottles or cellar
  - Sommelier pouring wine
  - Wine glasses with food
  - Elegant wine presentation
- **Notes:** Should emphasize sophistication and curation

### 8. Experience - Private Dining
**File:** `experience-private-dining.jpg`
- **Dimensions:** 600x500px (minimum)
- **Aspect Ratio:** 6:5
- **Description:** Private dining room
- **Suggested Content:**
  - Elegant private dining space
  - Set table for group dining
  - Intimate dining room
  - Luxurious private area
- **Notes:** Should convey intimacy and elegance

## Image Optimization Tips

1. **File Format:**
   - Use JPG for photographs
   - Compress images to balance quality and file size (aim for under 200KB per image)
   - Consider using WebP format for better compression

2. **Quality:**
   - Use high-resolution images that won't pixelate
   - Ensure images are properly lit and professionally shot
   - Choose images with good composition

3. **Consistency:**
   - Maintain consistent color grading across all images
   - Use similar photography styles throughout
   - Keep the overall aesthetic cohesive

4. **Stock Photos:**
   If using stock photos, recommended sources:
   - Unsplash (free)
   - Pexels (free)
   - Adobe Stock
   - Shutterstock
   - iStock

   Search terms: "fine dining", "restaurant interior", "gourmet food", "chef", "wine cellar", "luxury restaurant"

## Testing Images

To test that your images are loading correctly:

1. Place all images in the `/public/images/` directory
2. Start the development server: `npm run dev`
3. Open http://localhost:3000
4. Check each section to ensure images display properly
5. Test on different screen sizes

## Troubleshooting

If images aren't loading:
- Check that filenames match exactly (case-sensitive)
- Ensure images are in the correct directory (`/public/images/`)
- Clear browser cache and refresh
- Check browser console for errors
- Verify image file formats are supported (JPG, PNG, WebP)

## Future Customization

To change image paths in the code:
- **Hero:** `/components/Hero.tsx`
- **About:** `/components/About.tsx`
- **Menu:** `/components/Menu.tsx` (in the `menuItems` array)
- **Experience:** `/components/Experience.tsx` (in the `experiences` array)

Simply update the `src` attributes to point to your new image locations.
