import { NextResponse } from 'next/server';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const name = searchParams.get('name');
  const lat = searchParams.get('lat');
  const lng = searchParams.get('lng');

  if (!name) {
    return new NextResponse('Missing name', { status: 400 });
  }

  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;
  if (!apiKey) {
    // Fallback image if no key
    return NextResponse.redirect('https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=800&q=80');
  }

  try {
    // 1. Search for the place to get a photo_reference
    const searchUrl = `https://maps.googleapis.com/maps/api/place/findplacefromtext/json?input=${encodeURIComponent(name)}&inputtype=textquery&fields=photos&locationbias=point:${lat},${lng}&key=${apiKey}`;
    
    const searchRes = await fetch(searchUrl);
    const searchData = await searchRes.json();

    if (searchData.candidates && searchData.candidates.length > 0 && searchData.candidates[0].photos && searchData.candidates[0].photos.length > 0) {
      const photoRef = searchData.candidates[0].photos[0].photo_reference;
      
      // 2. Redirect to the actual photo URL
      const photoUrl = `https://maps.googleapis.com/maps/api/place/photo?maxwidth=800&photo_reference=${photoRef}&key=${apiKey}`;
      return NextResponse.redirect(photoUrl);
    } else {
      // Fallback if place has no photos
      return NextResponse.redirect('https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=800&q=80');
    }
  } catch (error) {
    console.error("Places API Photo Error:", error);
    return NextResponse.redirect('https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=800&q=80');
  }
}
