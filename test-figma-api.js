// Test script to check Figma API access
// Replace YOUR_TOKEN with your personal access token
// Replace FILE_KEY with your Figma file key (found in the file URL)

const FIGMA_TOKEN = 'YOUR_TOKEN';
const FILE_KEY = 'YOUR_FILE_KEY'; // e.g., from URL: https://www.figma.com/file/FILE_KEY/...

async function testFigmaAPI() {
  try {
    const response = await fetch(`https://api.figma.com/v1/files/${FILE_KEY}`, {
      headers: {
        'X-Figma-Token': FIGMA_TOKEN,
      },
    });

    if (response.ok) {
      const data = await response.json();
      console.log('✅ API Access: SUCCESS');
      console.log('File name:', data.name);
      console.log('Last modified:', data.lastModified);
      return true;
    } else {
      console.log('❌ API Access: FAILED');
      console.log('Status:', response.status);
      console.log('Error:', await response.text());
      return false;
    }
  } catch (error) {
    console.log('❌ API Access: ERROR');
    console.log('Error:', error.message);
    return false;
  }
}

testFigmaAPI();

