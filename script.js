// Supabaseに接続
const supabaseUrl = "https://khzqppvheuxahxbbjwfa.supabase.co";
const supabaseKey = "sb_publishable_sGRDjlka9KBDtQlWpCQUMw_a7o59eto";

if (!window.supabaseClient) {
    window.supabaseClient = window.supabase.createClient(
        supabaseUrl,
        supabaseKey
    );
}

const supabase = window.supabaseClient;


// 接続テスト
async function testConnection() {

    const { data, error } = await supabase
        .from("page_views")
        .select("*");

    if (error) {
        console.error(error);
    } else {
        console.log(data);
    }

}

testConnection();