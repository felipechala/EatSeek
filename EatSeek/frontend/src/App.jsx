import React, { useState } from 'react';
import { jacIsLoggedIn, jacLogin, jacSignup, jacLogout, jacSpawn } from './api';

export default function App() {
        const [view, setView] = useState((jacIsLoggedIn() ? "form" : "landing"));
        const [activeTab, setActiveTab] = useState("stores");
        const [error, setError] = useState("");

        const [location, setLocation] = useState("");
        const [radius, setRadius] = useState("5");

        const [suggestions, setSuggestions] = useState([]);
        const [showSuggestions, setShowSuggestions] = useState(false);
        const [debounceId, setDebounceId] = useState(null);

        const [allergyInput, setAllergyInput] = useState("");
        const [allergies, setAllergies] = useState([]);
        const [conditionInput, setConditionInput] = useState("");
        const [conditions, setConditions] = useState([]);
        const [restrictionInput, setRestrictionInput] = useState("");
        const [restrictions, setRestrictions] = useState([]);

        const [budget, setBudget] = useState("15");
        const [calories, setCalories] = useState("550");
        const [protein, setProtein] = useState("30");
        const [carbs, setCarbs] = useState("50");
        const [fat, setFat] = useState("30");
        const [macroFlex, setMacroFlex] = useState("20");

        const [stores, setStores] = useState([]);
        const [recipes, setRecipes] = useState([]);
        const [summary, setSummary] = useState("");
        const [expandedRecipe, setExpandedRecipe] = useState("");

        const [mapHtml, setMapHtml] = useState("");
        const [_stylesInjected, set_stylesInjected] = useState(false);

        const [formStep, setFormStep] = useState(1);
        const [showAdvanced, setShowAdvanced] = useState(false);
        const [selectedGoal, setSelectedGoal] = useState("");

        const [username, setUsername] = useState("");
        const [password, setPassword] = useState("");
        const [confirmPassword, setConfirmPassword] = useState("");
        const [authLoading, setAuthLoading] = useState(false);
        const [authError, setAuthError] = useState("");
        const [_prefsLoaded, set_prefsLoaded] = useState(false);

        var s_wrap = {"maxWidth": "1320px", "margin": "0 auto",
                  "fontFamily": "system-ui,-apple-system,sans-serif", "padding": "24px 16px"};
        var s_card = {"background": "var(--cd)", "borderRadius": "12px", "padding": "24px",
                  "marginBottom": "20px", "boxShadow": "var(--sh)"};
        var s_input = {"width": "100%", "padding": "10px 14px", "borderRadius": "8px",
                   "border": "1px solid var(--bd)", "fontSize": "14px", "boxSizing": "border-box",
                   "background": "var(--inp)", "color": "var(--tx)"};
        var s_btn_primary = {"padding": "14px 32px", "background": "#2ecc71", "color": "white",
                         "border": "none", "borderRadius": "10px", "cursor": "pointer",
                         "fontSize": "15px", "fontWeight": "600", "width": "100%"};
        var s_btn_add = {"padding": "8px 16px", "background": "#2ecc71", "color": "white",
                     "border": "none", "borderRadius": "8px", "cursor": "pointer",
                     "fontSize": "13px", "whiteSpace": "nowrap"};
        var s_btn_ghost = {"padding": "8px 18px", "background": "none", "border": "1px solid var(--bd)",
                       "borderRadius": "8px", "cursor": "pointer", "fontSize": "14px",
                       "color": "var(--tx)"};
        var s_btn_expand = {"background": "none", "border": "1px solid var(--be)", "borderRadius": "8px",
                        "padding": "8px 16px", "cursor": "pointer", "fontSize": "13px",
                        "color": "var(--t5)", "width": "100%", "marginTop": "12px"};
        var s_tag_strict = {"display": "inline-flex", "alignItems": "center", "gap": "4px",
                        "background": "var(--rb)", "color": "var(--rt)", "borderRadius": "20px",
                        "padding": "3px 10px 3px 12px", "fontSize": "13px",
                        "marginRight": "6px", "marginBottom": "6px"};
        var s_tag_x = {"background": "none", "border": "none", "cursor": "pointer",
                   "color": "var(--rt)", "fontSize": "14px", "padding": "0", "lineHeight": "1"};
        var s_badge_strict = {"background": "var(--bb)", "color": "white", "borderRadius": "4px",
                          "padding": "1px 7px", "fontSize": "11px", "fontWeight": "700"};
        var s_label = {"display": "block", "marginBottom": "6px", "fontSize": "13px",
                   "fontWeight": "600", "color": "var(--t5)"};
        var s_pill_cal  = {"background": "var(--p1b)", "color": "var(--p1c)", "borderRadius": "6px",
                       "padding": "4px 10px", "fontSize": "12px", "fontWeight": "600"};
        var s_pill_pro  = {"background": "var(--p2b)", "color": "var(--p2c)", "borderRadius": "6px",
                       "padding": "4px 10px", "fontSize": "12px", "fontWeight": "600"};
        var s_pill_carb = {"background": "var(--p3b)", "color": "var(--p3c)", "borderRadius": "6px",
                       "padding": "4px 10px", "fontSize": "12px", "fontWeight": "600"};
        var s_pill_fat  = {"background": "var(--p4b)", "color": "var(--p4c)", "borderRadius": "6px",
                       "padding": "4px 10px", "fontSize": "12px", "fontWeight": "600"};
        var s_item_row  = {"display": "flex", "justifyContent": "space-between", "alignItems": "center",
                       "padding": "8px 12px", "background": "var(--rw)", "borderRadius": "8px"};
        var s_ing_row   = {"display": "flex", "justifyContent": "space-between", "alignItems": "center",
                       "padding": "8px 0", "borderBottom": "1px solid var(--bf)", "fontSize": "14px"};
        var s_dist_pill = {"background": "var(--gb)", "color": "var(--gt)", "borderRadius": "20px",
                       "padding": "4px 12px", "fontSize": "13px", "fontWeight": "600",
                       "display": "block", "marginBottom": "4px"};
        var s_price_grn = {"color": "var(--gt)", "fontWeight": "700", "fontSize": "14px",
                       "whiteSpace": "nowrap", "marginLeft": "12px"};
        var s_cost_pill = {"background": "var(--gb)", "color": "var(--gt)", "borderRadius": "20px",
                       "padding": "5px 14px", "fontSize": "14px", "fontWeight": "700",
                       "whiteSpace": "nowrap", "marginLeft": "16px", "flexShrink": "0"};
        var s_summary   = {"background": "var(--gb)", "borderRadius": "12px", "padding": "16px",
                       "marginBottom": "20px", "borderLeft": "4px solid #2ecc71"};
        var s_tag_grey  = {"display": "inline-block", "background": "var(--dv)", "color": "var(--t5)",
                       "borderRadius": "12px", "padding": "3px 10px", "fontSize": "12px",
                       "marginRight": "5px", "marginBottom": "4px"};
        var s_error_box = {"background": "var(--rb)", "color": "var(--rt)", "borderRadius": "8px",
                       "padding": "12px 16px", "marginBottom": "16px", "fontSize": "14px"};

        // ── Tag-add helpers ───────────────────────────────────────────────────

        function add_allergy() {
            var v = allergyInput.trim();
            if (v && !allergies.includes(v)) {
                setAllergies([...allergies, v]);
                setAllergyInput("");
            }
        }

        function add_condition() {
            var v = conditionInput.trim();
            if (v && !conditions.includes(v)) {
                setConditions([...conditions, v]);
                setConditionInput("");
            }
        }

        function add_restriction() {
            var v = restrictionInput.trim();
            if (v && !restrictions.includes(v)) {
                setRestrictions([...restrictions, v]);
                setRestrictionInput("");
            }
        }

        function toggle_allergy(item) {
            if (allergies.includes(item)) {
                setAllergies(allergies.filter(x => x !== item));
            } else {
                setAllergies([...allergies, item]);
            }
        }

        function toggle_condition(item) {
            if (conditions.includes(item)) {
                setConditions(conditions.filter(x => x !== item));
            } else {
                setConditions([...conditions, item]);
            }
        }

        function toggle_restriction(item) {
            if (restrictions.includes(item)) {
                setRestrictions(restrictions.filter(x => x !== item));
            } else {
                setRestrictions([...restrictions, item]);
            }
        }

        function apply_goal(goal) {
            setSelectedGoal(goal);
            if (goal === "lose_weight") { setCalories("400"); setProtein("35"); setCarbs("35"); setFat("15"); }
            else if (goal === "maintain") { setCalories("550"); setProtein("30"); setCarbs("50"); setFat("30"); }
            else if (goal === "build_muscle") { setCalories("700"); setProtein("50"); setCarbs("60"); setFat("25"); }
            else if (goal === "high_protein") { setCalories("550"); setProtein("45"); setCarbs("35"); setFat("20"); }
            else if (goal === "low_carb") { setCalories("500"); setProtein("35"); setCarbs("20"); setFat("30"); }
            else if (goal === "balanced") { setCalories("550"); setProtein("30"); setCarbs("50"); setFat("25"); }
        }


        async function do_fetch_suggestions(q) {
            var result = await jacSpawn("get_autocomplete", "", {"query": q});
            if (result.reports && result.reports.length > 0) {
                setSuggestions(result.reports[0]);
                setShowSuggestions((suggestions).length > 0);
            }
        }

        function on_location_change(val) {
            setLocation(val);
            if (debounceId !== null) {
                clearTimeout(debounceId);
            }
            if ((val).length >= 3) {
                setDebounceId(setTimeout(() => { do_fetch_suggestions(val); }, 400));
            } else {
                setSuggestions([]);
                setShowSuggestions(false);
            }
        }

        function select_suggestion(s) {
            setLocation(s);
            setSuggestions([]);
            setShowSuggestions(false);
        }

        function inject_theme() {
            if (! _stylesInjected) {
                set_stylesInjected(true);
                var _s = document.createElement("style");
                _s.textContent = ":root{--pg:#f7f8fa;--cd:#fff;--inp:#fff;--rw:#f8f9fa;--tx:#1a1a1a;--t2:#888;--t3:#aaa;--t4:#bbb;--t5:#555;--t6:#333;--t7:#444;--t8:#666;--t9:#222;--ta:#777;--bd:#ddd;--be:#eee;--bf:#f5f5f5;--dv:#f0f0f0;--sh:0 2px 10px rgba(0,0,0,.07);--gb:#eafaf1;--gt:#27ae60;--gs:#1e8449;--rb:#fdecea;--rt:#c0392b;--bb:#e74c3c;--wn:#e74c3c;--fl:#f39c12;--p1b:#fff3e0;--p1c:#e67e22;--p2b:#e3f2fd;--p2c:#1565c0;--p3b:#f3e5f5;--p3c:#6a1b9a;--p4b:#fce4ec;--p4c:#ad1457;--hg:#f0fdf4;--sc:#f8f9fa}@media(prefers-color-scheme:dark){:root{--pg:#0a0a0a;--cd:#161616;--inp:#1e1e1e;--rw:#1a1a1a;--tx:#f0f0f0;--t2:#888;--t3:#666;--t4:#555;--t5:#a0a0a0;--t6:#d0d0d0;--t7:#c0c0c0;--t8:#a0a0a0;--t9:#e0e0e0;--ta:#888;--bd:#2a2a2a;--be:#222;--bf:#1a1a1a;--dv:#222;--sh:0 2px 12px rgba(0,0,0,.5);--gb:#0d1f0d;--gt:#4ade80;--gs:#4ade80;--rb:#2d1515;--rt:#f87171;--bb:#c0392b;--wn:#f87171;--fl:#fbbf24;--p1b:#2d2000;--p1c:#ffb74d;--p2b:#0a1e3a;--p2c:#64b5f6;--p3b:#1e0a2a;--p3c:#ce93d8;--p4b:#2a0a15;--p4c:#f48fb1;--hg:#0d1f0d;--sc:#111}}body{margin:0;background:var(--pg);color:var(--tx)}html{scroll-behavior:smooth}*{box-sizing:border-box}";
                document.head.appendChild(_s);
            }
        }

        function build_map_html(api_key, clat, clng,
                           r_mi, raw_stores) {
            var sj = JSON.stringify(raw_stores);
            var lat_s = String(clat);
            var lng_s = String(clng);
            var r_s = String(r_mi);
            return "<!DOCTYPE html><html><head>"
                + "<meta charset='utf-8'>"
                + "<style>*{margin:0;padding:0}html,body,#m{width:100%;height:100%}</style>"
                + "</head><body><div id='m'></div>"
                + "<script>"
                + "function initMap(){"
                + "var c={lat:" + lat_s + ",lng:" + lng_s + "};"
                + "var m=new google.maps.Map(document.getElementById('m'),{"
                + "center:c,zoom:12,disableDefaultUI:false,zoomControl:true,"
                + "mapTypeControl:false,streetViewControl:false,fullscreenControl:false});"
                + "new google.maps.Marker({position:c,map:m,title:'Your Location',"
                + "icon:{path:google.maps.SymbolPath.CIRCLE,scale:10,"
                + "fillColor:'#2ecc71',fillOpacity:1,strokeColor:'#fff',strokeWeight:3}});"
                + "new google.maps.Circle({map:m,center:c,radius:" + r_s + "*1609.34,"
                + "fillColor:'#2ecc71',fillOpacity:0.08,"
                + "strokeColor:'#2ecc71',strokeWeight:2,strokeOpacity:0.5});"
                + "var ss=" + sj + "||[];"
                + "for(var i=0;i<ss.length;i++){(function(s){"
                + "var la=parseFloat(s.lat||0),lo=parseFloat(s.lng||0);"
                + "if(!la||!lo)return;"
                + "var mk=new google.maps.Marker({position:{lat:la,lng:lo},map:m,title:s.name||''});"
                + "var iw=new google.maps.InfoWindow({content:"
                + "'<b>'+(s.name||'')+'</b><br><span style=color:#777>'+(s.address||'')+'</span>'});"
                + "mk.addListener('click',function(){iw.open(m,mk);});"
                + "})(ss[i])}"
                + "var b=new google.maps.LatLngBounds();"
                + "var rd=" + r_s + "/69.0,rl=" + r_s + "/(69.0*0.7854);"
                + "b.extend({lat:" + lat_s + "+rd,lng:" + lng_s + "});"
                + "b.extend({lat:" + lat_s + "-rd,lng:" + lng_s + "});"
                + "b.extend({lat:" + lat_s + ",lng:" + lng_s + "+rl});"
                + "b.extend({lat:" + lat_s + ",lng:" + lng_s + "-rl});"
                + "m.fitBounds(b);"
                + "}"
                + "</script>"
                + "<script src='https://maps.googleapis.com/maps/api/js?key="
                + api_key + "&callback=initMap' async defer></script>"
                + "</body></html>";
        }

        async function apply_user_data() {
            var result = await jacSpawn("load_user_data", "", {});
            if (result.reports && result.reports.length > 0) {
                var d = result.reports[0];
                if (d && d["location"]) {
                    setLocation(d["location"] || "");
                    setRadius(String(d["radius_miles"] || "5"));
                    setAllergies(d["allergies"] || []);
                    setConditions(d["conditions"] || []);
                    setRestrictions(d["restrictions"] || []);
                    setBudget(String(d["budget"] || "15"));
                    setCalories(String(d["calories"] || "550"));
                    setProtein(String(d["protein_g"] || "30"));
                    setCarbs(String(d["carbs_g"] || "50"));
                    setFat(String(d["fat_g"] || "30"));
                    setMacroFlex(String(d["macro_flex_pct"] || "20"));
                    if (d["stores"]) {
                        setStores(d["stores"] || []);
                        setRecipes(d["recipes"] || []);
                        setSummary(d["summary"] || "");
                        var ak = String(d["maps_api_key"] || "");
                        var cl = parseFloat(d["center_lat"] || 0);
                        var cg = parseFloat(d["center_lng"] || 0);
                        var sl = d["store_locations"] || [];
                        if (ak && cl && cg) {
                            setMapHtml(build_map_html(ak, cl, cg, parseFloat(radius), sl));
                        }
                        setActiveTab("stores");
                        setView("results");
                        return;
                    }
                }
            }
            setFormStep(1);
            setView("form");
        }

        async function handle_login() {
            if (! username.trim() || ! password) {
                setAuthError("Please fill in all fields.");
                return;
            }
            setAuthError("");
            setAuthLoading(true);
            var success = await jacLogin(username, password);
            setAuthLoading(false);
            if (success) {
                setPassword("");
                await apply_user_data();
            } else {
                setAuthError("Invalid username or password.");
            }
        }

        async function handle_signup() {
            if (! username.trim() || ! password) {
                setAuthError("Please fill in all fields.");
                return;
            }
            if (password !== confirmPassword) {
                setAuthError("Passwords don't match.");
                return;
            }
            if ((password).length < 4) {
                setAuthError("Password must be at least 4 characters.");
                return;
            }
            setAuthError("");
            setAuthLoading(true);
            var result = await jacSignup(username, password);
            setAuthLoading(false);
            if (result["success"]) {
                setPassword("");
                setConfirmPassword("");
                await apply_user_data();
            } else {
                setAuthError(result["error"] || "Signup failed.");
            }
        }

        function handle_logout() {
            jacLogout();
            setStores([]);
            setRecipes([]);
            setSummary("");
            setMapHtml("");
            setLocation("");
            setAllergies([]);
            setConditions([]);
            setRestrictions([]);
            setUsername("");
            setPassword("");
            setAuthError("");
            setFormStep(1);
            setShowAdvanced(false);
            setSelectedGoal("");
            setView("landing");
        }

        async function handle_submit() {
            if (! location.trim()) {
                setError("Please enter your location.");
                return;
            }
            setError("");
            setView("loading");
            var result = await jacSpawn("save_and_search", "", {
                "location": location.trim(),
                "radius_miles": parseFloat(radius),
                "allergies": allergies,
                "budget": parseFloat(budget),
                "calories": parseInt(calories, 10),
                "protein_g": parseInt(protein, 10),
                "carbs_g": parseInt(carbs, 10),
                "fat_g": parseInt(fat, 10),
                "macro_flex_pct": parseInt(macroFlex, 10),
                "conditions": conditions,
                "restrictions": restrictions
            });
            if (result.reports && result.reports.length > 0) {
                var data = result.reports[0];
                setStores(data.stores || []);
                setRecipes(data.recipes || []);
                setSummary(data.summary || "");
                var ak = String(data["maps_api_key"] || "");
                var cl = parseFloat(data["center_lat"] || 0);
                var cg = parseFloat(data["center_lng"] || 0);
                var sl = data["store_locations"] || [];
                if (ak && cl && cg) {
                    setMapHtml(build_map_html(ak, cl, cg, parseFloat(radius), sl));
                }
                setActiveTab("stores");
                setView("results");
            } else {
                setError("Search failed. Please try again.");
                setView("form");
            }
        }

        inject_theme();

        if (! _prefsLoaded && jacIsLoggedIn()) {
            set_prefsLoaded(true);
            apply_user_data();
        }

        if (view === "landing") {
            var _lp = {"fontFamily": "system-ui,-apple-system,sans-serif", "minHeight": "100vh"};
            var _sec = {"maxWidth": "1060px", "margin": "0 auto", "padding": "0 24px"};

            return <div style={_lp}>
                <nav style={{"position": "sticky", "top": "0", "zIndex": "100",
                              "background": "var(--pg)", "borderBottom": "1px solid var(--bd)"}}>
                    <div style={{"maxWidth": "1060px", "margin": "0 auto", "padding": "0 24px",
                                  "display": "flex", "justifyContent": "space-between",
                                  "alignItems": "center", "height": "56px"}}>
                        <span style={{"fontSize": "20px", "fontWeight": "800",
                                      "color": "var(--tx)", "letterSpacing": "-0.5px"}}>
                            {"🍽️ eatseek"}
                        </span>
                        <div style={{"display": "flex", "gap": "10px", "alignItems": "center"}}>
                            <button
                                onClick={() => { setAuthError(""); setView("login"); }}
                                style={{"padding": "7px 16px", "background": "none",
                                        "border": "1px solid var(--bd)", "borderRadius": "8px",
                                        "cursor": "pointer", "fontSize": "14px",
                                        "color": "var(--tx)"}}
                            >Sign In</button>
                            <button
                                onClick={() => { setAuthError(""); setView("signup"); }}
                                style={{"padding": "7px 16px", "background": "#2ecc71",
                                        "color": "white", "border": "none", "borderRadius": "8px",
                                        "cursor": "pointer", "fontSize": "14px",
                                        "fontWeight": "600"}}
                            >Get Started</button>
                        </div>
                    </div>
                </nav>

                <div style={{"padding": "80px 24px 60px", "maxWidth": "760px", "margin": "0 auto",
                              "textAlign": "center"}}>
                    <div style={{"display": "inline-block", "padding": "5px 14px",
                                  "background": "var(--hg)", "color": "var(--gt)",
                                  "borderRadius": "20px", "fontSize": "13px", "fontWeight": "600",
                                  "marginBottom": "20px", "border": "1px solid var(--gt)"}}>
                        AI-Powered Meal Planning
                    </div>
                    <h1 style={{"fontSize": "48px", "fontWeight": "800", "lineHeight": "1.1",
                                "margin": "0 0 20px", "color": "var(--tx)",
                                "letterSpacing": "-1px"}}>
                        {"Meal planning that starts with what's actually near you"}
                    </h1>
                    <p style={{"fontSize": "18px", "lineHeight": "1.6", "color": "var(--t5)",
                                "margin": "0 auto 32px", "maxWidth": "580px"}}>
                        {"Find real grocery stores in your area, then get personalized recipes that match your budget, diet, and macros using ingredients you can actually buy."}
                    </p>
                    <div style={{"display": "flex", "gap": "12px", "justifyContent": "center",
                                  "flexWrap": "wrap"}}>
                        <button
                            onClick={() => { setAuthError(""); setView("signup"); }}
                            style={{"padding": "14px 32px", "background": "#2ecc71",
                                    "color": "white", "border": "none", "borderRadius": "10px",
                                    "cursor": "pointer", "fontSize": "16px", "fontWeight": "700"}}
                        >Get Started Free</button>
                        <button
                            onClick={() => { setAuthError(""); setView("signup"); }}
                            style={{"padding": "14px 32px", "background": "none",
                                    "border": "1px solid var(--bd)", "borderRadius": "10px",
                                    "cursor": "pointer", "fontSize": "16px", "fontWeight": "600",
                                    "color": "var(--tx)"}}
                        >{"See How It Works"}</button>
                    </div>
                </div>

                <div style={{"maxWidth": "700px", "margin": "0 auto 80px", "padding": "0 24px"}}>
                    <div style={{"background": "var(--cd)", "borderRadius": "16px",
                                  "boxShadow": "var(--sh)", "overflow": "hidden",
                                  "border": "1px solid var(--bd)"}}>
                        <div style={{"padding": "16px 20px", "borderBottom": "1px solid var(--bd)",
                                      "display": "flex", "justifyContent": "space-between",
                                      "alignItems": "center"}}>
                            <span style={{"fontWeight": "700", "fontSize": "15px",
                                          "color": "var(--tx)"}}>
                                {"🍽️ Your Food Plan"}
                            </span>
                            <span style={{"fontSize": "13px", "color": "var(--t2)"}}>
                                {"📍 Ann Arbor, MI • 5 mi"}
                            </span>
                        </div>
                        <div style={{"padding": "16px 20px"}}>
                            <div style={{"display": "flex", "gap": "10px",
                                          "marginBottom": "14px"}}>
                                <div style={{"flex": "1", "background": "var(--rw)",
                                              "borderRadius": "10px", "padding": "12px 14px"}}>
                                    <div style={{"display": "flex", "justifyContent": "space-between",
                                                  "alignItems": "center"}}>
                                        <span style={{"fontWeight": "600", "fontSize": "14px",
                                                      "color": "var(--tx)"}}>{"Trader Joe's"}</span>
                                        <span style={{"color": "var(--gt)", "fontSize": "12px",
                                                      "fontWeight": "600"}}>0.8 mi</span>
                                    </div>
                                    <p style={{"margin": "4px 0 0", "fontSize": "12px",
                                                "color": "var(--t2)"}}>Open until 9 PM</p>
                                </div>
                                <div style={{"flex": "1", "background": "var(--rw)",
                                              "borderRadius": "10px", "padding": "12px 14px"}}>
                                    <div style={{"display": "flex", "justifyContent": "space-between",
                                                  "alignItems": "center"}}>
                                        <span style={{"fontWeight": "600", "fontSize": "14px",
                                                      "color": "var(--tx)"}}>Whole Foods</span>
                                        <span style={{"color": "var(--gt)", "fontSize": "12px",
                                                      "fontWeight": "600"}}>1.2 mi</span>
                                    </div>
                                    <p style={{"margin": "4px 0 0", "fontSize": "12px",
                                                "color": "var(--t2)"}}>Open until 10 PM</p>
                                </div>
                            </div>
                            <div style={{"background": "var(--rw)", "borderRadius": "10px",
                                          "padding": "14px 16px"}}>
                                <div style={{"display": "flex", "justifyContent": "space-between",
                                              "alignItems": "center", "marginBottom": "8px"}}>
                                    <span style={{"fontWeight": "700", "fontSize": "15px",
                                                  "color": "var(--tx)"}}>
                                        Mediterranean Chickpea Bowl
                                    </span>
                                    <span style={{"background": "var(--gb)", "color": "var(--gt)",
                                                  "borderRadius": "20px", "padding": "3px 10px",
                                                  "fontSize": "13px", "fontWeight": "600"}}>
                                        $4.50
                                    </span>
                                </div>
                                <div style={{"display": "flex", "gap": "6px", "flexWrap": "wrap"}}>
                                    <span style={{"background": "var(--p1b)", "color": "var(--p1c)",
                                                  "borderRadius": "6px", "padding": "3px 8px",
                                                  "fontSize": "11px", "fontWeight": "600"}}>
                                        520 cal
                                    </span>
                                    <span style={{"background": "var(--p2b)", "color": "var(--p2c)",
                                                  "borderRadius": "6px", "padding": "3px 8px",
                                                  "fontSize": "11px", "fontWeight": "600"}}>
                                        32g protein
                                    </span>
                                    <span style={{"background": "var(--p3b)", "color": "var(--p3c)",
                                                  "borderRadius": "6px", "padding": "3px 8px",
                                                  "fontSize": "11px", "fontWeight": "600"}}>
                                        48g carbs
                                    </span>
                                    <span style={{"background": "var(--p4b)", "color": "var(--p4c)",
                                                  "borderRadius": "6px", "padding": "3px 8px",
                                                  "fontSize": "11px", "fontWeight": "600"}}>
                                        18g fat
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div style={{"background": "var(--sc)", "padding": "80px 24px",
                              "borderTop": "1px solid var(--bd)",
                              "borderBottom": "1px solid var(--bd)"}}>
                    <div style={{"maxWidth": "1060px", "margin": "0 auto", "textAlign": "center"}}>
                        <h2 style={{"fontSize": "32px", "fontWeight": "800", "margin": "0 0 8px",
                                    "color": "var(--tx)", "letterSpacing": "-0.5px"}}>How It Works</h2>
                        <p style={{"color": "var(--t2)", "fontSize": "16px", "margin": "0 0 48px"}}>
                            Three steps to smarter meal planning
                        </p>
                        <div style={{"display": "flex", "gap": "24px", "flexWrap": "wrap",
                                      "justifyContent": "center"}}>
                            <div style={{"flex": "1", "minWidth": "240px", "maxWidth": "320px",
                                          "textAlign": "center"}}>
                                <div style={{"width": "48px", "height": "48px", "borderRadius": "50%",
                                              "background": "#2ecc71", "color": "white",
                                              "display": "inline-flex", "alignItems": "center",
                                              "justifyContent": "center", "fontSize": "20px",
                                              "fontWeight": "800", "marginBottom": "16px"}}>1</div>
                                <h3 style={{"margin": "0 0 8px", "fontSize": "18px",
                                            "fontWeight": "700", "color": "var(--tx)"}}>
                                    Set Your Location
                                </h3>
                                <p style={{"margin": "0", "fontSize": "14px", "lineHeight": "1.5",
                                            "color": "var(--t5)"}}>
                                    Enter your address and search radius to discover grocery stores nearby.
                                </p>
                            </div>
                            <div style={{"flex": "1", "minWidth": "240px", "maxWidth": "320px",
                                          "textAlign": "center"}}>
                                <div style={{"width": "48px", "height": "48px", "borderRadius": "50%",
                                              "background": "#2ecc71", "color": "white",
                                              "display": "inline-flex", "alignItems": "center",
                                              "justifyContent": "center", "fontSize": "20px",
                                              "fontWeight": "800", "marginBottom": "16px"}}>2</div>
                                <h3 style={{"margin": "0 0 8px", "fontSize": "18px",
                                            "fontWeight": "700", "color": "var(--tx)"}}>
                                    Add Your Preferences
                                </h3>
                                <p style={{"margin": "0", "fontSize": "14px", "lineHeight": "1.5",
                                            "color": "var(--t5)"}}>
                                    Set dietary restrictions, allergies, a per-meal budget, and macro targets.
                                </p>
                            </div>
                            <div style={{"flex": "1", "minWidth": "240px", "maxWidth": "320px",
                                          "textAlign": "center"}}>
                                <div style={{"width": "48px", "height": "48px", "borderRadius": "50%",
                                              "background": "#2ecc71", "color": "white",
                                              "display": "inline-flex", "alignItems": "center",
                                              "justifyContent": "center", "fontSize": "20px",
                                              "fontWeight": "800", "marginBottom": "16px"}}>3</div>
                                <h3 style={{"margin": "0 0 8px", "fontSize": "18px",
                                            "fontWeight": "700", "color": "var(--tx)"}}>
                                    Get Your Plan
                                </h3>
                                <p style={{"margin": "0", "fontSize": "14px", "lineHeight": "1.5",
                                            "color": "var(--t5)"}}>
                                    Receive AI-generated recipes using real ingredients from stores near you.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                <div style={{"padding": "80px 24px", "maxWidth": "1060px", "margin": "0 auto"}}>
                    <div style={{"textAlign": "center", "marginBottom": "48px"}}>
                        <h2 style={{"fontSize": "32px", "fontWeight": "800", "margin": "0 0 8px",
                                    "color": "var(--tx)", "letterSpacing": "-0.5px"}}>
                            Everything you need for smarter meals
                        </h2>
                        <p style={{"color": "var(--t2)", "fontSize": "16px", "margin": "0"}}>
                            No generic recipe sites. Real stores, real prices, real plans.
                        </p>
                    </div>
                    <div style={{"display": "grid",
                                  "gridTemplateColumns": "repeat(auto-fit, minmax(240px, 1fr))",
                                  "gap": "20px"}}>
                        <div style={{"background": "var(--cd)", "borderRadius": "14px",
                                      "padding": "28px 24px", "boxShadow": "var(--sh)",
                                      "border": "1px solid var(--bd)"}}>
                            <div style={{"fontSize": "32px", "marginBottom": "14px"}}>🏪</div>
                            <h3 style={{"margin": "0 0 8px", "fontSize": "17px", "fontWeight": "700",
                                        "color": "var(--tx)"}}>Recipes From Real Stores</h3>
                            <p style={{"margin": "0", "fontSize": "14px", "lineHeight": "1.5",
                                        "color": "var(--t5)"}}>
                                Every recipe uses ingredients available at grocery stores within your radius. No guesswork.
                            </p>
                        </div>
                        <div style={{"background": "var(--cd)", "borderRadius": "14px",
                                      "padding": "28px 24px", "boxShadow": "var(--sh)",
                                      "border": "1px solid var(--bd)"}}>
                            <div style={{"fontSize": "32px", "marginBottom": "14px"}}>🥗</div>
                            <h3 style={{"margin": "0 0 8px", "fontSize": "17px", "fontWeight": "700",
                                        "color": "var(--tx)"}}>Diet-Aware Recommendations</h3>
                            <p style={{"margin": "0", "fontSize": "14px", "lineHeight": "1.5",
                                        "color": "var(--t5)"}}>
                                {"Kosher, vegan, gluten-free, halal -- set your restrictions and every result respects them."}
                            </p>
                        </div>
                        <div style={{"background": "var(--cd)", "borderRadius": "14px",
                                      "padding": "28px 24px", "boxShadow": "var(--sh)",
                                      "border": "1px solid var(--bd)"}}>
                            <div style={{"fontSize": "32px", "marginBottom": "14px"}}>💰</div>
                            <h3 style={{"margin": "0 0 8px", "fontSize": "17px", "fontWeight": "700",
                                        "color": "var(--tx)"}}>Budget & Macro Planning</h3>
                            <p style={{"margin": "0", "fontSize": "14px", "lineHeight": "1.5",
                                        "color": "var(--t5)"}}>
                                Set calorie, protein, carb, and fat targets plus a per-meal budget and stay on track.
                            </p>
                        </div>
                        <div style={{"background": "var(--cd)", "borderRadius": "14px",
                                      "padding": "28px 24px", "boxShadow": "var(--sh)",
                                      "border": "1px solid var(--bd)"}}>
                            <div style={{"fontSize": "32px", "marginBottom": "14px"}}>📱</div>
                            <h3 style={{"margin": "0 0 8px", "fontSize": "17px", "fontWeight": "700",
                                        "color": "var(--tx)"}}>Save & Resume Anytime</h3>
                            <p style={{"margin": "0", "fontSize": "14px", "lineHeight": "1.5",
                                        "color": "var(--t5)"}}>
                                Your preferences and results are saved. Come back and pick up right where you left off.
                            </p>
                        </div>
                    </div>
                </div>

                <div style={{"background": "var(--sc)", "padding": "80px 24px",
                              "textAlign": "center", "borderTop": "1px solid var(--bd)",
                              "borderBottom": "1px solid var(--bd)"}}>
                    <h2 style={{"fontSize": "32px", "fontWeight": "800", "margin": "0 0 12px",
                                "color": "var(--tx)", "letterSpacing": "-0.5px"}}>
                        Ready to plan smarter meals?
                    </h2>
                    <p style={{"color": "var(--t5)", "fontSize": "16px", "margin": "0 0 28px",
                                "maxWidth": "460px", "marginLeft": "auto", "marginRight": "auto",
                                "lineHeight": "1.5"}}>
                        Join Eatseek and start discovering recipes built around your real neighborhood.
                    </p>
                    <button
                        onClick={() => { setAuthError(""); setView("signup"); }}
                        style={{"padding": "14px 36px", "background": "#2ecc71", "color": "white",
                                "border": "none", "borderRadius": "10px", "cursor": "pointer",
                                "fontSize": "16px", "fontWeight": "700"}}
                    >Get Started Free</button>
                    <p style={{"marginTop": "16px", "fontSize": "14px", "color": "var(--t2)"}}>
                        {"Already have an account? "}
                        <span
                            onClick={() => { setAuthError(""); setView("login"); }}
                            style={{"color": "#2ecc71", "cursor": "pointer", "fontWeight": "600"}}
                        >{"Sign in"}</span>
                    </p>
                </div>

                <div style={{"padding": "24px", "textAlign": "center"}}>
                    <p style={{"margin": "0", "fontSize": "13px", "color": "var(--t3)"}}>
                        {"©2026 eatseek • Built for smarter grocery planning"}
                    </p>
                </div>
            </div>;
        }

        if (view === "login") {
            return <div style={{"maxWidth": "420px", "margin": "0 auto",
                                "fontFamily": "system-ui,-apple-system,sans-serif",
                                "padding": "24px 16px"}}>
                <div style={{"textAlign": "center", "marginTop": "60px", "marginBottom": "28px"}}>
                    <div style={{"fontSize": "48px", "marginBottom": "12px"}}>🍽️</div>
                    <h1 style={{"fontSize": "28px", "margin": "0 0 8px", "color": "var(--tx)",
                                "fontWeight": "800"}}>Welcome back</h1>
                    <p style={{"color": "var(--t2)", "margin": "0", "fontSize": "14px"}}>
                        Sign in to your eatseek account
                    </p>
                </div>

                <div style={s_card}>
                    {authError && <div style={s_error_box}>⚠️ {authError}</div>}

                    <div style={{"marginBottom": "16px"}}>
                        <label style={s_label}>Username</label>
                        <input
                            value={username}
                            onChange={(e) => { setUsername(e.target.value); }}
                            onKeyDown={(e) => {
                                if (e.key === "Enter") { handle_login(); }
                            }}
                            placeholder="Enter username"
                            style={s_input}
                        />
                    </div>

                    <div style={{"marginBottom": "24px"}}>
                        <label style={s_label}>Password</label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => { setPassword(e.target.value); }}
                            onKeyDown={(e) => {
                                if (e.key === "Enter") { handle_login(); }
                            }}
                            placeholder="Enter password"
                            style={s_input}
                        />
                    </div>

                    <button
                        onClick={() => { handle_login(); }}
                        disabled={authLoading}
                        style={s_btn_primary}
                    >
                        {authLoading && "Signing in..." || "Sign In"}
                    </button>

                    <p style={{"textAlign": "center", "marginTop": "16px", "fontSize": "14px",
                               "color": "var(--t2)"}}>
                        {"Don't have an account? "}
                        <span
                            onClick={() => { setAuthError(""); setView("signup"); }}
                            style={{"color": "#2ecc71", "cursor": "pointer", "fontWeight": "600"}}
                        >Sign up</span>
                    </p>
                </div>

                <p style={{"textAlign": "center", "marginTop": "8px", "fontSize": "14px",
                           "color": "var(--t3)"}}>
                    <span
                        onClick={() => { setView("landing"); }}
                        style={{"cursor": "pointer", "color": "var(--t2)"}}
                    >{"← Back to home"}</span>
                </p>
            </div>;
        }

        if (view === "signup") {
            return <div style={{"maxWidth": "420px", "margin": "0 auto",
                                "fontFamily": "system-ui,-apple-system,sans-serif",
                                "padding": "24px 16px"}}>
                <div style={{"textAlign": "center", "marginTop": "60px", "marginBottom": "28px"}}>
                    <div style={{"fontSize": "48px", "marginBottom": "12px"}}>🍽️</div>
                    <h1 style={{"fontSize": "28px", "margin": "0 0 8px", "color": "var(--tx)",
                                "fontWeight": "800"}}>Create your account</h1>
                    <p style={{"color": "var(--t2)", "margin": "0", "fontSize": "14px"}}>
                        Start planning smarter meals in seconds
                    </p>
                </div>

                <div style={s_card}>
                    {authError && <div style={s_error_box}>⚠️ {authError}</div>}

                    <div style={{"marginBottom": "16px"}}>
                        <label style={s_label}>Username</label>
                        <input
                            value={username}
                            onChange={(e) => { setUsername(e.target.value); }}
                            placeholder="Choose a username"
                            style={s_input}
                        />
                    </div>

                    <div style={{"marginBottom": "16px"}}>
                        <label style={s_label}>Password</label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => { setPassword(e.target.value); }}
                            placeholder="Choose a password"
                            style={s_input}
                        />
                    </div>

                    <div style={{"marginBottom": "24px"}}>
                        <label style={s_label}>Confirm Password</label>
                        <input
                            type="password"
                            value={confirmPassword}
                            onChange={(e) => { setConfirmPassword(e.target.value); }}
                            onKeyDown={(e) => {
                                if (e.key === "Enter") { handle_signup(); }
                            }}
                            placeholder="Confirm your password"
                            style={s_input}
                        />
                    </div>

                    <button
                        onClick={() => { handle_signup(); }}
                        disabled={authLoading}
                        style={s_btn_primary}
                    >
                        {authLoading && "Creating account..." || "Create Account"}
                    </button>

                    <p style={{"textAlign": "center", "marginTop": "16px", "fontSize": "14px",
                               "color": "var(--t2)"}}>
                        {"Already have an account? "}
                        <span
                            onClick={() => { setAuthError(""); setView("login"); }}
                            style={{"color": "#2ecc71", "cursor": "pointer", "fontWeight": "600"}}
                        >Sign in</span>
                    </p>
                </div>

                <p style={{"textAlign": "center", "marginTop": "8px", "fontSize": "14px",
                           "color": "var(--t3)"}}>
                    <span
                        onClick={() => { setView("landing"); }}
                        style={{"cursor": "pointer", "color": "var(--t2)"}}
                    >{"← Back to home"}</span>
                </p>
            </div>;
        }

        if (view === "loading") {
            return <div style={{"maxWidth": "660px", "margin": "100px auto", "textAlign": "center",
                                "fontFamily": "system-ui,sans-serif", "padding": "0 24px"}}>
                <div style={{"fontSize": "56px", "marginBottom": "20px"}}>🍽️</div>
                <h2 style={{"color": "#2ecc71", "fontSize": "24px", "marginBottom": "8px",
                            "fontWeight": "700"}}>Finding your perfect meals...</h2>
                <p style={{"color": "var(--t2)", "fontSize": "15px", "maxWidth": "420px",
                           "margin": "0 auto 32px", "lineHeight": "1.6"}}>
                    {"Searching stores near "} <strong>{location}</strong> {" and crafting recipes tailored to your preferences."}
                </p>
                <div style={{"display": "flex", "justifyContent": "center", "gap": "10px"}}>
                    <div style={{"width": "12px", "height": "12px", "borderRadius": "50%",
                                 "background": "#2ecc71"}} />
                    <div style={{"width": "12px", "height": "12px", "borderRadius": "50%",
                                 "background": "#2ecc71", "opacity": "0.6"}} />
                    <div style={{"width": "12px", "height": "12px", "borderRadius": "50%",
                                 "background": "#2ecc71", "opacity": "0.3"}} />
                </div>
            </div>;
        }

        if (view === "results") {
            return <div style={s_wrap}>
                <div style={{"display": "flex", "justifyContent": "space-between",
                              "alignItems": "center", "marginBottom": "24px"}}>
                    <div>
                        <h1 style={{"margin": "0 0 4px", "fontSize": "24px", "color": "var(--tx)",
                                    "fontWeight": "700"}}>🍽️ Your Food Plan</h1>
                        <p style={{"margin": "0", "color": "var(--t2)", "fontSize": "14px"}}>
                            📍 {location} · {radius} mi radius
                        </p>
                    </div>
                    <div style={{"display": "flex", "gap": "8px"}}>
                        <button onClick={() => { setFormStep(1); setView("form"); }} style={s_btn_ghost}>
                            ← New Search
                        </button>
                        <button onClick={() => { handle_logout(); }}
                            style={{"padding": "8px 14px", "background": "none",
                                    "border": "1px solid var(--bd)", "borderRadius": "8px",
                                    "cursor": "pointer", "fontSize": "13px", "color": "var(--t3)"}}>
                            Logout
                        </button>
                    </div>
                </div>

                {summary && <div style={s_summary}>
                    <p style={{"margin": "0", "color": "var(--gs)", "fontSize": "14px",
                               "lineHeight": "1.6"}}>{summary}</p>
                </div>}

                {mapHtml && <div style={s_card}>
                    <h3 style={{"margin": "0 0 12px", "fontSize": "15px", "color": "var(--t9)",
                                "fontWeight": "700"}}>🗺️ Nearby Stores</h3>
                    <iframe
                        srcDoc={mapHtml}
                        style={{"width": "100%", "height": "420px", "border": "none",
                                "borderRadius": "8px"}}
                    />
                </div>}

                <div style={{"display": "flex", "borderBottom": "2px solid var(--dv)",
                              "marginBottom": "24px"}}>
                    <button
                        onClick={() => { setActiveTab("stores"); }}
                        style={{"padding": "12px 24px", "border": "none", "background": "none",
                                "cursor": "pointer", "fontSize": "15px", "fontWeight": "600",
                                "color": (activeTab === "stores" ? "#2ecc71" : "var(--t3)"),
                                "borderBottom": (activeTab === "stores"
                                                 ? "3px solid #2ecc71" : "3px solid transparent"),
                                "marginBottom": "-2px"}}
                    >
                        🏪 Stores ({String((stores).length)})
                    </button>
                    <button
                        onClick={() => { setActiveTab("recipes"); }}
                        style={{"padding": "12px 24px", "border": "none", "background": "none",
                                "cursor": "pointer", "fontSize": "15px", "fontWeight": "600",
                                "color": (activeTab === "recipes" ? "#2ecc71" : "var(--t3)"),
                                "borderBottom": (activeTab === "recipes"
                                                 ? "3px solid #2ecc71" : "3px solid transparent"),
                                "marginBottom": "-2px"}}
                    >
                        👨‍🍳 Recipes ({String((recipes).length)})
                    </button>
                </div>

                {activeTab === "stores" && <div style={{"display": "grid",
                    "gridTemplateColumns": "repeat(2, 1fr)", "gap": "0 20px"}}>
                    {! stores &&
                     <p style={{"color": "var(--t4)", "textAlign": "center", "padding": "40px 0",
                                "gridColumn": "1 / -1"}}>
                         No stores found. Try increasing your radius.
                     </p>}
                    {stores.map(s => <div key={s.address} style={s_card}>
                        <div style={{"display": "flex", "justifyContent": "space-between",
                                      "alignItems": "flex-start", "marginBottom": "12px"}}>
                            <div>
                                <h3 style={{"margin": "0 0 4px", "fontSize": "17px",
                                           "color": "var(--tx)"}}>{s.name}</h3>
                                <p style={{"margin": "0 0 2px", "color": "var(--ta)",
                                           "fontSize": "13px"}}>📍 {s.address}</p>
                                {s.hours &&
                                 <p style={{"margin": "0", "color": "var(--t3)", "fontSize": "12px"}}>
                                     🕐 {s.hours}
                                 </p>}
                            </div>
                            <div style={{"textAlign": "right", "flexShrink": "0",
                                         "marginLeft": "12px"}}>
                                <span style={s_dist_pill}>{String(s.distance_miles)} mi</span>
                                <span style={{"color": "var(--t4)", "fontSize": "12px"}}>{s.store_type}</span>
                            </div>
                        </div>
                        {s.items && <div>
                            <p style={{"margin": "0 0 8px", "fontSize": "13px",
                                       "fontWeight": "600", "color": "var(--t8)",
                                       "borderTop": "1px solid var(--bf)",
                                       "paddingTop": "12px"}}>
                                Available Items
                            </p>
                            <div style={{"display": "grid", "gap": "6px"}}>
                                {s.items.map(item => <div key={item.name} style={s_item_row}>
                                    <div>
                                        <span style={{"fontSize": "14px", "fontWeight": "500",
                                                      "color": "var(--t6)"}}>{item.name}</span>
                                        <span style={{"marginLeft": "8px", "fontSize": "11px",
                                                      "color": "var(--t3)", "background": "var(--be)",
                                                      "padding": "2px 7px",
                                                      "borderRadius": "10px"}}>
                                            {item.category}
                                        </span>
                                        {item.notes &&
                                         <span style={{"marginLeft": "6px", "fontSize": "11px",
                                                       "color": "var(--t4)"}}>{item.notes}</span>}
                                    </div>
                                    <span style={s_price_grn}>
                                        {"$" + String(item.estimated_price) + "/" + item.unit}
                                    </span>
                                </div>)}
                            </div>
                        </div>}
                    </div>)}
                </div>}

                {activeTab === "recipes" && <div style={{"display": "grid",
                    "gridTemplateColumns": "repeat(2, 1fr)", "gap": "0 20px"}}>
                    {! recipes &&
                     <p style={{"color": "var(--t4)", "textAlign": "center", "padding": "40px 0",
                                "gridColumn": "1 / -1"}}>
                         No recipes found.
                     </p>}
                    {recipes.map(r => <div key={r.name} style={s_card}>
                        <div style={{"display": "flex", "justifyContent": "space-between",
                                      "alignItems": "flex-start", "marginBottom": "10px"}}>
                            <div style={{"flex": "1"}}>
                                <h3 style={{"margin": "0 0 4px", "fontSize": "18px",
                                           "color": "var(--tx)"}}>{r.name}</h3>
                                <p style={{"margin": "0", "color": "var(--t2)", "fontSize": "14px",
                                           "lineHeight": "1.4"}}>{r.description}</p>
                            </div>
                            <span style={s_cost_pill}>{"$" + String(r.estimated_cost)}</span>
                        </div>

                        {r.macros_per_serving &&
                         <div style={{"display": "flex", "flexWrap": "wrap", "gap": "6px",
                                       "marginBottom": "10px"}}>
                            <span style={s_pill_cal}>
                                🔥 {String(r.macros_per_serving.calories)} kcal
                            </span>
                            <span style={s_pill_pro}>
                                💪 {String(r.macros_per_serving.protein_g)}g protein
                            </span>
                            <span style={s_pill_carb}>
                                🌾 {String(r.macros_per_serving.carbs_g)}g carbs
                            </span>
                            <span style={s_pill_fat}>
                                🥑 {String(r.macros_per_serving.fat_g)}g fat
                            </span>
                         </div>}

                        <div style={{"display": "flex", "gap": "16px", "fontSize": "13px",
                                      "color": "var(--t2)", "marginBottom": "10px",
                                      "flexWrap": "wrap"}}>
                            <span>⏱ {String(r.prep_time_mins)}m prep</span>
                            <span>🔥 {String(r.cook_time_mins)}m cook</span>
                            <span>🍽 {String(r.servings)} serving(s)</span>
                            {r.macro_deviation_pct !== null &&
                             <span>📊 {String(r.macro_deviation_pct)}% macro dev</span>}
                            {r.budget_deviation_pct !== null &&
                             <span>💵 {String(r.budget_deviation_pct)}% budget dev</span>}
                        </div>

                        {r.tags && <div style={{"marginBottom": "12px"}}>
                            {r.tags.map(t => <span key={t} style={s_tag_grey}>{t}</span>)}
                        </div>}

                        <button
                            onClick={() => {
                                setExpandedRecipe((expandedRecipe === r.name
                                                   ? "" : r.name));
                            }}
                            style={s_btn_expand}
                        >
                            {(expandedRecipe === r.name
                              ? "▲ Hide Details" : "▼ Ingredients & Instructions")}
                        </button>

                        {expandedRecipe === r.name && <div style={{"marginTop": "16px"}}>
                            <p style={{"fontWeight": "700", "fontSize": "14px",
                                       "marginBottom": "10px", "color": "var(--t6)"}}>
                                🛒 Ingredients
                            </p>
                            <div style={{"marginBottom": "16px"}}>
                                {r.ingredients.map(ing => <div key={ing.item} style={s_ing_row}>
                                    <div>
                                        <span style={{"fontWeight": "500"}}>{ing.quantity}</span>
                                        <span style={{"marginLeft": "6px",
                                                      "color": "var(--t7)"}}>{ing.item}</span>
                                        <span style={{"marginLeft": "8px", "fontSize": "12px",
                                                      "color": "var(--t3)"}}>@ {ing.store}</span>
                                    </div>
                                    <span style={{"color": "var(--gt)", "fontWeight": "600"}}>
                                        {"$" + String(ing.estimated_price)}
                                    </span>
                                </div>)}
                            </div>
                            <p style={{"fontWeight": "700", "fontSize": "14px",
                                       "marginBottom": "10px", "color": "var(--t6)"}}>
                                👨‍🍳 Instructions
                            </p>
                            <ol style={{"paddingLeft": "20px", "margin": "0"}}>
                                {r.instructions.map(step => <li key={step}
                                      style={{"marginBottom": "8px", "fontSize": "14px",
                                              "color": "var(--t7)", "lineHeight": "1.5"}}>
                                    {step}
                                </li>)}
                            </ol>
                        </div>}
                    </div>)}
                </div>}
            </div>;
        }

        var _steps = ["Location", "Dietary", "Goals", "Review"];
        var _chip = {"display": "inline-flex", "alignItems": "center", "padding": "8px 16px",
                 "borderRadius": "20px", "fontSize": "13px", "cursor": "pointer",
                 "border": "1px solid var(--bd)", "background": "none", "color": "var(--t5)",
                 "marginRight": "8px", "marginBottom": "8px", "transition": "all .15s ease"};
        var _chip_on = {"display": "inline-flex", "alignItems": "center", "padding": "8px 16px",
                    "borderRadius": "20px", "fontSize": "13px", "cursor": "pointer",
                    "border": "1px solid #2ecc71", "background": "#2ecc71", "color": "white",
                    "marginRight": "8px", "marginBottom": "8px", "fontWeight": "600",
                    "transition": "all .15s ease"};
        var _step_card = {"background": "var(--cd)", "borderRadius": "16px", "padding": "32px 28px",
                      "boxShadow": "var(--sh)", "marginBottom": "24px"};
        var _nav_row = {"display": "flex", "justifyContent": "space-between", "alignItems": "center",
                    "gap": "12px", "marginTop": "8px"};
        var _btn_next = {"padding": "12px 28px", "background": "#2ecc71", "color": "white",
                     "border": "none", "borderRadius": "10px", "cursor": "pointer",
                     "fontSize": "15px", "fontWeight": "600"};
        var _btn_back = {"padding": "12px 28px", "background": "none", "color": "var(--t5)",
                     "border": "1px solid var(--bd)", "borderRadius": "10px",
                     "cursor": "pointer", "fontSize": "15px"};
        var _section_lbl = {"fontSize": "13px", "fontWeight": "600", "color": "var(--t5)",
                        "marginBottom": "10px", "display": "flex", "alignItems": "center",
                        "gap": "8px"};

        return <div style={{"maxWidth": "620px", "margin": "0 auto",
                            "fontFamily": "system-ui,-apple-system,sans-serif",
                            "padding": "24px 16px", "minHeight": "100vh"}}>

            <div style={{"display": "flex", "justifyContent": "space-between",
                          "alignItems": "center", "marginBottom": "32px"}}>
                <span style={{"fontSize": "20px", "fontWeight": "800", "color": "var(--tx)",
                              "letterSpacing": "-0.5px"}}>{"🍽️ eatseek"}</span>
                <button onClick={() => { handle_logout(); }}
                    style={{"padding": "6px 14px", "background": "none",
                            "border": "1px solid var(--bd)", "borderRadius": "8px",
                            "cursor": "pointer", "fontSize": "13px", "color": "var(--t3)"}}>
                    Logout
                </button>
            </div>

            <div style={{"display": "flex", "alignItems": "center", "marginBottom": "32px",
                          "gap": "0"}}>
                {range(4).map(i => <div key={String(i)} style={{"display": "flex", "alignItems": "center",
                                            "flex": (i < 3 ? "1" : "0 0 auto")}}>
                    <div style={{"display": "flex", "flexDirection": "column",
                                  "alignItems": "center", "gap": "6px", "position": "relative",
                                  "zIndex": "1"}}>
                        <div style={{"width": "32px", "height": "32px", "borderRadius": "50%",
                                      "display": "flex", "alignItems": "center",
                                      "justifyContent": "center", "fontSize": "13px",
                                      "fontWeight": "700",
                                      "background": ((i + 1) <= formStep ? "#2ecc71" : "var(--dv)"),
                                      "color": ((i + 1) <= formStep ? "white" : "var(--t4)"),
                                      "transition": "all .2s ease"}}>
                            {((i + 1) < formStep ? "✓" : String(i + 1))}
                        </div>
                        <span style={{"fontSize": "11px", "fontWeight": "600",
                                      "color": ((i + 1) === formStep ? "var(--tx)" : "var(--t4)"),
                                      "whiteSpace": "nowrap"}}>
                            {_steps[i]}
                        </span>
                    </div>
                    {(i < 3) && <div style={{"flex": "1", "height": "2px", "margin": "0 8px",
                                               "marginBottom": "20px",
                                               "background": ((i + 1) < formStep ? "#2ecc71" : "var(--dv)"),
                                               "transition": "all .2s ease"}} />}
                </div>)}
            </div>

            {error && <div style={s_error_box}>{"⚠️ "}{error}</div>}

            {formStep === 1 && <div>
                <div style={_step_card}>
                    <h2 style={{"margin": "0 0 4px", "fontSize": "22px", "fontWeight": "800",
                                "color": "var(--tx)"}}>{"Where are you?"}</h2>
                    <p style={{"margin": "0 0 24px", "fontSize": "14px", "color": "var(--t2)",
                               "lineHeight": "1.5"}}>
                        {"We'll find grocery stores near your location."}
                    </p>

                    <div style={{"marginBottom": "24px", "position": "relative"}}>
                        <label style={_section_lbl}>{"📍 Address or city"}</label>
                        <input
                            value={location}
                            onChange={(e) => { on_location_change(e.target.value); }}
                            onKeyDown={(e) => {
                                if (e.key === "Enter") {
                                    setSuggestions([]);
                                    setShowSuggestions(false);
                                }
                                if (e.key === "Escape") {
                                    setSuggestions([]);
                                    setShowSuggestions(false);
                                }
                            }}
                            onBlur={(e) => {
                                setTimeout(() => { setShowSuggestions(false); }, 150);
                            }}
                            placeholder="e.g. 123 Main St, Ann Arbor, MI"
                            style={{"width": "100%", "padding": "14px 16px", "borderRadius": "10px",
                                    "border": "1px solid var(--bd)", "fontSize": "15px",
                                    "boxSizing": "border-box", "background": "var(--inp)",
                                    "color": "var(--tx)"}}
                        />
                        {showSuggestions && <div style={{"position": "absolute", "top": "100%",
                                                            "left": "0", "right": "0",
                                                            "background": "var(--cd)",
                                                            "border": "1px solid var(--bd)",
                                                            "borderTop": "none",
                                                            "borderRadius": "0 0 10px 10px",
                                                            "boxShadow": "0 4px 12px rgba(0,0,0,0.15)",
                                                            "zIndex": "100"}}>
                            {suggestions.map(s => <div
                                key={s}
                                onMouseDown={(e) => { select_suggestion(s); }}
                                style={{"padding": "12px 16px", "cursor": "pointer",
                                        "fontSize": "14px", "color": "var(--t6)",
                                        "borderBottom": "1px solid var(--bf)"}}
                            >
                                {"📍 "}{s}
                            </div>)}
                        </div>}
                    </div>

                    <div>
                        <label style={_section_lbl}>{"📏 Search radius"}</label>
                        <div style={{"display": "flex", "flexWrap": "wrap", "gap": "0"}}>
                            {[1, 3, 5, 10, 25].map(v => <span key={String(v)}
                                onClick={() => { setRadius(String(v)); }}
                                style={(radius === String(v) ? _chip_on : _chip)}
                            >{String(v)}{" mi"}</span>)}
                        </div>
                    </div>
                </div>

                <div style={_nav_row}>
                    <div />
                    <button
                        onClick={() => {
                            if (location.trim()) {
                                setError("");
                                setFormStep(2);
                            } else {
                                setError("Please enter a location to continue.");
                            }
                        }}
                        style={_btn_next}
                    >{"Continue →"}</button>
                </div>
            </div>}

            {formStep === 2 && <div>
                <div style={_step_card}>
                    <h2 style={{"margin": "0 0 4px", "fontSize": "22px", "fontWeight": "800",
                                "color": "var(--tx)"}}>{"Any dietary needs?"}</h2>
                    <p style={{"margin": "0 0 28px", "fontSize": "14px", "color": "var(--t2)",
                               "lineHeight": "1.5"}}>
                        {"Select anything that applies. These are strict — the AI will always respect them."}
                    </p>

                    <div style={{"marginBottom": "28px"}}>
                        <label style={_section_lbl}>
                            {"⚠️ Allergies"}
                            <span style={{"background": "var(--rb)", "color": "var(--rt)",
                                          "borderRadius": "4px", "padding": "1px 7px",
                                          "fontSize": "10px", "fontWeight": "700"}}>STRICT</span>
                        </label>
                        <div style={{"display": "flex", "flexWrap": "wrap", "gap": "0"}}>
                            {["Peanuts", "Tree Nuts", "Dairy", "Eggs",
                                                   "Shellfish", "Soy", "Wheat", "Gluten", "Fish",
                                                   "Sesame"].map(a => <span key={a}
                                onClick={() => { toggle_allergy(a); }}
                                style={(allergies.includes(a) ? _chip_on : _chip)}
                            >{a}</span>)}
                        </div>
                        <div style={{"display": "flex", "gap": "8px", "marginTop": "8px"}}>
                            <input
                                value={allergyInput}
                                onChange={(e) => { setAllergyInput(e.target.value); }}
                                onKeyDown={(e) => { if (e.key === "Enter") { add_allergy(); } }}
                                placeholder="Other allergy..."
                                style={{"flex": "1", "padding": "8px 12px", "borderRadius": "8px",
                                        "border": "1px solid var(--bd)", "fontSize": "13px",
                                        "background": "var(--inp)", "color": "var(--tx)",
                                        "boxSizing": "border-box"}}
                            />
                            <button onClick={() => { add_allergy(); }}
                                style={{"padding": "8px 14px", "background": "var(--dv)",
                                        "border": "none", "borderRadius": "8px", "cursor": "pointer",
                                        "fontSize": "13px", "color": "var(--t5)"}}>+ Add</button>
                        </div>
                    </div>

                    <div style={{"marginBottom": "28px"}}>
                        <label style={_section_lbl}>
                            {"🥗 Dietary preferences"}
                            <span style={{"background": "var(--rb)", "color": "var(--rt)",
                                          "borderRadius": "4px", "padding": "1px 7px",
                                          "fontSize": "10px", "fontWeight": "700"}}>STRICT</span>
                        </label>
                        <div style={{"display": "flex", "flexWrap": "wrap", "gap": "0"}}>
                            {["Vegetarian", "Vegan", "Kosher", "Halal",
                                                   "Keto", "Paleo", "Pescatarian",
                                                   "Gluten-Free", "Whole30"].map(r => <span key={r}
                                onClick={() => { toggle_restriction(r); }}
                                style={(restrictions.includes(r) ? _chip_on : _chip)}
                            >{r}</span>)}
                        </div>
                        <div style={{"display": "flex", "gap": "8px", "marginTop": "8px"}}>
                            <input
                                value={restrictionInput}
                                onChange={(e) => { setRestrictionInput(e.target.value); }}
                                onKeyDown={(e) => { if (e.key === "Enter") { add_restriction(); } }}
                                placeholder="Other preference..."
                                style={{"flex": "1", "padding": "8px 12px", "borderRadius": "8px",
                                        "border": "1px solid var(--bd)", "fontSize": "13px",
                                        "background": "var(--inp)", "color": "var(--tx)",
                                        "boxSizing": "border-box"}}
                            />
                            <button onClick={() => { add_restriction(); }}
                                style={{"padding": "8px 14px", "background": "var(--dv)",
                                        "border": "none", "borderRadius": "8px", "cursor": "pointer",
                                        "fontSize": "13px", "color": "var(--t5)"}}>+ Add</button>
                        </div>
                    </div>

                    <div>
                        <label style={_section_lbl}>
                            {"🏥 Medical conditions"}
                            <span style={{"background": "var(--rb)", "color": "var(--rt)",
                                          "borderRadius": "4px", "padding": "1px 7px",
                                          "fontSize": "10px", "fontWeight": "700"}}>STRICT</span>
                        </label>
                        <div style={{"display": "flex", "flexWrap": "wrap", "gap": "0"}}>
                            {["Diabetes", "Celiac", "Hypertension",
                                                   "High Cholesterol", "Lactose Intolerance",
                                                   "IBS", "GERD"].map(c => <span key={c}
                                onClick={() => { toggle_condition(c); }}
                                style={(conditions.includes(c) ? _chip_on : _chip)}
                            >{c}</span>)}
                        </div>
                        <div style={{"display": "flex", "gap": "8px", "marginTop": "8px"}}>
                            <input
                                value={conditionInput}
                                onChange={(e) => { setConditionInput(e.target.value); }}
                                onKeyDown={(e) => { if (e.key === "Enter") { add_condition(); } }}
                                placeholder="Other condition..."
                                style={{"flex": "1", "padding": "8px 12px", "borderRadius": "8px",
                                        "border": "1px solid var(--bd)", "fontSize": "13px",
                                        "background": "var(--inp)", "color": "var(--tx)",
                                        "boxSizing": "border-box"}}
                            />
                            <button onClick={() => { add_condition(); }}
                                style={{"padding": "8px 14px", "background": "var(--dv)",
                                        "border": "none", "borderRadius": "8px", "cursor": "pointer",
                                        "fontSize": "13px", "color": "var(--t5)"}}>+ Add</button>
                        </div>
                    </div>
                </div>

                <div style={_nav_row}>
                    <button onClick={() => { setFormStep(1); }} style={_btn_back}>{"← Back"}</button>
                    <button onClick={() => { setFormStep(3); }} style={_btn_next}>{"Continue →"}</button>
                </div>
            </div>}

            {formStep === 3 && <div>
                <div style={_step_card}>
                    <h2 style={{"margin": "0 0 4px", "fontSize": "22px", "fontWeight": "800",
                                "color": "var(--tx)"}}>{"Set your goals"}</h2>
                    <p style={{"margin": "0 0 28px", "fontSize": "14px", "color": "var(--t2)",
                               "lineHeight": "1.5"}}>
                        {"Choose a budget and goal. The AI can flex within your tolerance."}
                    </p>

                    <div style={{"marginBottom": "28px"}}>
                        <label style={_section_lbl}>{"💰 Per-meal budget"}</label>
                        <div style={{"display": "flex", "flexWrap": "wrap", "gap": "0"}}>
                            <span onClick={() => { setBudget("8"); }}
                                style={(budget === "8" ? _chip_on : _chip)}>{"Under $10"}</span>
                            <span onClick={() => { setBudget("12"); }}
                                style={(budget === "12" ? _chip_on : _chip)}>{"$10 – $15"}</span>
                            <span onClick={() => { setBudget("17"); }}
                                style={(budget === "17" ? _chip_on : _chip)}>{"$15 – $20"}</span>
                            <span onClick={() => { setBudget("25"); }}
                                style={(budget === "25" ? _chip_on : _chip)}>{"$20+"}</span>
                        </div>
                        <div style={{"display": "flex", "alignItems": "center", "gap": "8px",
                                      "marginTop": "8px"}}>
                            <span style={{"fontSize": "13px", "color": "var(--t5)"}}>{"Exact: $"}</span>
                            <input type="number" value={budget} min="1" max="200" step="0.5"
                                   onChange={(e) => { setBudget(e.target.value); }}
                                   style={{"width": "80px", "padding": "8px 10px",
                                           "borderRadius": "8px", "border": "1px solid var(--bd)",
                                           "fontSize": "14px", "background": "var(--inp)",
                                           "color": "var(--tx)", "boxSizing": "border-box"}} />
                            <span style={{"fontSize": "13px", "color": "var(--t4)"}}>/ meal</span>
                        </div>
                    </div>

                    <div style={{"marginBottom": "28px"}}>
                        <label style={_section_lbl}>{"🎯 Nutrition goal"}</label>
                        <div style={{"display": "flex", "flexWrap": "wrap", "gap": "0"}}>
                            <span onClick={() => { apply_goal("lose_weight"); }}
                                style={(selectedGoal === "lose_weight" ? _chip_on : _chip)}>
                                {"🔥 Lose Weight"}</span>
                            <span onClick={() => { apply_goal("maintain"); }}
                                style={(selectedGoal === "maintain" ? _chip_on : _chip)}>
                                {"⚖️ Maintain"}</span>
                            <span onClick={() => { apply_goal("build_muscle"); }}
                                style={(selectedGoal === "build_muscle" ? _chip_on : _chip)}>
                                {"💪 Build Muscle"}</span>
                            <span onClick={() => { apply_goal("high_protein"); }}
                                style={(selectedGoal === "high_protein" ? _chip_on : _chip)}>
                                {"🥩 High Protein"}</span>
                            <span onClick={() => { apply_goal("low_carb"); }}
                                style={(selectedGoal === "low_carb" ? _chip_on : _chip)}>
                                {"🥬 Low Carb"}</span>
                            <span onClick={() => { apply_goal("balanced"); }}
                                style={(selectedGoal === "balanced" ? _chip_on : _chip)}>
                                {"🍽️ Balanced"}</span>
                        </div>
                    </div>

                    <div>
                        <button onClick={() => { setShowAdvanced(! showAdvanced); }}
                            style={{"background": "none", "border": "none", "cursor": "pointer",
                                    "fontSize": "13px", "fontWeight": "600", "color": "var(--t5)",
                                    "padding": "0", "display": "flex", "alignItems": "center",
                                    "gap": "6px"}}>
                            {(showAdvanced ? "▼" : "▶")}
                            {" Customize macros & flexibility"}
                        </button>
                        {showAdvanced && <div style={{"marginTop": "16px", "padding": "20px",
                                                         "background": "var(--rw)",
                                                         "borderRadius": "12px"}}>
                            <div style={{"display": "grid", "gridTemplateColumns": "1fr 1fr",
                                          "gap": "14px"}}>
                                <div>
                                    <label style={s_label}>{"Calories (kcal)"}</label>
                                    <input type="number" value={calories} min="200" max="5000" step="50"
                                           onChange={(e) => { setCalories(e.target.value); setSelectedGoal(""); }}
                                           style={s_input} />
                                </div>
                                <div>
                                    <label style={s_label}>{"Protein (g)"}</label>
                                    <input type="number" value={protein} min="0" max="500"
                                           onChange={(e) => { setProtein(e.target.value); setSelectedGoal(""); }}
                                           style={s_input} />
                                </div>
                                <div>
                                    <label style={s_label}>{"Carbs (g)"}</label>
                                    <input type="number" value={carbs} min="0" max="1000"
                                           onChange={(e) => { setCarbs(e.target.value); setSelectedGoal(""); }}
                                           style={s_input} />
                                </div>
                                <div>
                                    <label style={s_label}>{"Fat (g)"}</label>
                                    <input type="number" value={fat} min="0" max="500"
                                           onChange={(e) => { setFat(e.target.value); setSelectedGoal(""); }}
                                           style={s_input} />
                                </div>
                            </div>
                            <div style={{"marginTop": "14px"}}>
                                <label style={s_label}>{"Flexibility: ±"}{macroFlex}{"%"}</label>
                                <input type="range" min="0" max="50" value={macroFlex}
                                       onChange={(e) => { setMacroFlex(e.target.value); }}
                                       style={{"width": "100%", "accentColor": "#2ecc71",
                                               "cursor": "pointer"}} />
                                <div style={{"display": "flex", "justifyContent": "space-between",
                                              "fontSize": "11px", "color": "var(--t4)"}}>
                                    <span>Exact</span><span>Very flexible</span>
                                </div>
                            </div>
                            <p style={{"margin": "12px 0 0", "fontSize": "11px", "color": "var(--t4)",
                                       "lineHeight": "1.4"}}>
                                {"Flexibility applies to calories, macros, and budget. Allergies and restrictions are always strict."}
                            </p>
                        </div>}
                    </div>
                </div>

                <div style={_nav_row}>
                    <button onClick={() => { setFormStep(2); }} style={_btn_back}>{"← Back"}</button>
                    <button onClick={() => { setFormStep(4); }} style={_btn_next}>{"Continue →"}</button>
                </div>
            </div>}

            {formStep === 4 && <div>
                <div style={_step_card}>
                    <h2 style={{"margin": "0 0 4px", "fontSize": "22px", "fontWeight": "800",
                                "color": "var(--tx)"}}>{"Ready to generate"}</h2>
                    <p style={{"margin": "0 0 28px", "fontSize": "14px", "color": "var(--t2)",
                               "lineHeight": "1.5"}}>
                        {"Review your selections, then hit Generate."}
                    </p>

                    <div style={{"marginBottom": "20px", "padding": "16px 20px",
                                  "background": "var(--rw)", "borderRadius": "12px"}}>
                        <div style={{"display": "flex", "justifyContent": "space-between",
                                      "alignItems": "center", "marginBottom": "4px"}}>
                            <span style={{"fontSize": "13px", "fontWeight": "600",
                                          "color": "var(--t5)"}}>{"📍 Location"}</span>
                            <button onClick={() => { setFormStep(1); }}
                                style={{"background": "none", "border": "none", "cursor": "pointer",
                                        "fontSize": "12px", "color": "#2ecc71",
                                        "fontWeight": "600"}}>Edit</button>
                        </div>
                        <p style={{"margin": "0", "fontSize": "15px", "fontWeight": "600",
                                   "color": "var(--tx)"}}>{location}</p>
                        <p style={{"margin": "2px 0 0", "fontSize": "13px",
                                   "color": "var(--t2)"}}>{radius}{" mile radius"}</p>
                    </div>

                    <div style={{"marginBottom": "20px", "padding": "16px 20px",
                                  "background": "var(--rw)", "borderRadius": "12px"}}>
                        <div style={{"display": "flex", "justifyContent": "space-between",
                                      "alignItems": "center", "marginBottom": "4px"}}>
                            <span style={{"fontSize": "13px", "fontWeight": "600",
                                          "color": "var(--t5)"}}>{"🥗 Dietary needs"}</span>
                            <button onClick={() => { setFormStep(2); }}
                                style={{"background": "none", "border": "none", "cursor": "pointer",
                                        "fontSize": "12px", "color": "#2ecc71",
                                        "fontWeight": "600"}}>Edit</button>
                        </div>
                        {((allergies).length > 0 || (restrictions).length > 0 || (conditions).length > 0)
                          && <div style={{"display": "flex", "flexWrap": "wrap", "gap": "6px",
                                            "marginTop": "8px"}}>
                            {allergies.map(t => <span key={t} style={{"display": "inline-block", "padding": "4px 12px",
                                                     "borderRadius": "16px", "fontSize": "12px",
                                                     "fontWeight": "600",
                                                     "background": "var(--rb)",
                                                     "color": "var(--rt)"}}>{t}</span>
                             )}
                            {restrictions.map(t => <span key={t} style={{"display": "inline-block", "padding": "4px 12px",
                                                     "borderRadius": "16px", "fontSize": "12px",
                                                     "fontWeight": "600",
                                                     "background": "var(--gb)",
                                                     "color": "var(--gt)"}}>{t}</span>
                             )}
                            {conditions.map(t => <span key={t} style={{"display": "inline-block", "padding": "4px 12px",
                                                     "borderRadius": "16px", "fontSize": "12px",
                                                     "fontWeight": "600",
                                                     "background": "var(--p2b)",
                                                     "color": "var(--p2c)"}}>{t}</span>
                             )}
                        </div>}
                        {((allergies).length === 0 && (restrictions).length === 0 && (conditions).length === 0)
                          && <p style={{"margin": "4px 0 0", "fontSize": "13px",
                                         "color": "var(--t4)", "fontStyle": "italic"}}>
                            {"None selected"}
                        </p>}
                    </div>

                    <div style={{"padding": "16px 20px", "background": "var(--rw)",
                                  "borderRadius": "12px"}}>
                        <div style={{"display": "flex", "justifyContent": "space-between",
                                      "alignItems": "center", "marginBottom": "4px"}}>
                            <span style={{"fontSize": "13px", "fontWeight": "600",
                                          "color": "var(--t5)"}}>{"🎯 Goals & Budget"}</span>
                            <button onClick={() => { setFormStep(3); }}
                                style={{"background": "none", "border": "none", "cursor": "pointer",
                                        "fontSize": "12px", "color": "#2ecc71",
                                        "fontWeight": "600"}}>Edit</button>
                        </div>
                        <div style={{"display": "flex", "gap": "10px", "flexWrap": "wrap",
                                      "marginTop": "8px"}}>
                            <span style={{"display": "inline-flex", "alignItems": "center",
                                          "gap": "4px", "padding": "5px 12px",
                                          "borderRadius": "8px", "fontSize": "13px",
                                          "fontWeight": "600",
                                          "background": "var(--gb)", "color": "var(--gt)"}}>
                                {"💰 $"}{budget}{"/meal"}
                            </span>
                            {selectedGoal && <span style={{"display": "inline-flex",
                                          "alignItems": "center", "gap": "4px",
                                          "padding": "5px 12px", "borderRadius": "8px",
                                          "fontSize": "13px", "fontWeight": "600",
                                          "background": "var(--p1b)", "color": "var(--p1c)"}}>
                                {"🎯 "}{selectedGoal.replace("_", " ").replace(/\w\S*/g, w => w.charAt(0).toUpperCase() + w.slice(1))}
                            </span>}
                        </div>
                        <div style={{"display": "flex", "gap": "8px", "flexWrap": "wrap",
                                      "marginTop": "10px"}}>
                            <span style={s_pill_cal}>{calories}{" kcal"}</span>
                            <span style={s_pill_pro}>{protein}{"g protein"}</span>
                            <span style={s_pill_carb}>{carbs}{"g carbs"}</span>
                            <span style={s_pill_fat}>{fat}{"g fat"}</span>
                            <span style={{"padding": "4px 10px", "borderRadius": "6px",
                                          "fontSize": "12px", "fontWeight": "600",
                                          "background": "var(--dv)",
                                          "color": "var(--t5)"}}>{"±"}{macroFlex}{"%"}</span>
                        </div>
                    </div>
                </div>

                <div style={{"display": "flex", "flexDirection": "column", "gap": "10px"}}>
                    <button onClick={() => { handle_submit(); }}
                        style={{"padding": "16px 32px", "background": "#2ecc71", "color": "white",
                                "border": "none", "borderRadius": "12px", "cursor": "pointer",
                                "fontSize": "16px", "fontWeight": "700", "width": "100%"}}>
                        {"🚀 Generate My Plan"}
                    </button>
                    <button onClick={() => { setFormStep(3); }} style={{"padding": "10px",
                            "background": "none", "border": "none", "cursor": "pointer",
                            "fontSize": "14px", "color": "var(--t4)"}}>
                        {"← Go back"}
                    </button>
                </div>
            </div>}

            <div style={{"height": "48px"}} />
        </div>;
}
