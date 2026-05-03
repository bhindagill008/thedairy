// 1. Initialize Supabase
// Replace these with your actual URL and Anon Key from the Supabase Dashboard
const SUPABASE_URL = 'https://qczcqhlpzsjugowrsukb.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR... (paste your full anon key here)';

const supabase = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// 2. Fetch Data (Example)
// Make sure you have a table named 'test_table' in your Supabase database
async function fetchData() {
    const outputDiv = document.getElementById('output');

    try {
        // Attempt to select data from a table
        const { data, error } = await supabase
            .from('test_table') // Replace 'test_table' with your actual table name
            .select('*');

        if (error) {
            throw error;
        }

        if (data && data.length > 0) {
            outputDiv.innerHTML = `<pre>${JSON.stringify(data, null, 2)}</pre>`;
        } else {
            outputDiv.innerHTML = "Connected to Supabase, but the table is empty.";
        }

    } catch (error) {
        console.error("Error fetching data:", error);
        outputDiv.innerHTML = `Error: ${error.message}. <br> Make sure your keys are correct and RLS policies allow reading.`;
    }
}

// Run the function when the page loads
fetchData();