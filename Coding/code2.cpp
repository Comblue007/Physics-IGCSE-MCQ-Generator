/*
// Made by Bekzodbek Asiljanov
#include <bits/stdc++.h>
#include <cstdint>
#include <type_traits>
#include <vector>
using namespace std;
#define ll int64_t

int main()
{
    // freopen("speeding.in", "r", stdin);
    // freopen("speeding.out", "w", stdout);
    ios::sync_with_stdio(false);
    cin.tie(0);
    cout.tie(0);

    ll t;
    cin >> t;
    while(t--){
        ll n, c, d;
        cin >> n >> c >> d;
        vector<ll> vec(n * n);
        ll arr[n][n];
        bool check = true;
        for(ll i = 0; i < n * n; i++){
            cin >> vec[i];
        }
        arr[0][0] = 1;
        for(ll i = 0; i < n - 1; i++){
            for(ll w = 0; w < n; w++){
                ll coun = count(vec.begin(), vec.end(), arr[i][w] + c);
                ll cou = count(vec.begin(), vec.end(), arr[i][w] + d);
                if((coun == 0 || cou == 0) && w != n - 1){
                    check = false;
                    break;
                }
                else{
                    arr[i + 1][w] = arr[i][w] + c;
                    arr[i][w + 1] = arr[i][w] + d;
                    auto p = find(vec.begin(), vec.end(), arr[i][w] + c);
                    auto j = find(vec.begin(), vec.end(), arr[i][w] + d);
                    ll dist = distance(vec.begin(), p);
                    ll dista =distance(vec.begin(), j);
                    vec.erase(vec.begin() + dist);
                    vec.erase(vec.begin() + dista);
                }
            }
            if(check == false) break;
        }
        if(check == true) cout << "YES\n";
        else cout << "NO\n";
    }
}
n c d
3 2 3
9 5 1 11 8
1 4 7
3 6 
*/




// Made by Bekzodbek Asiljanov
#include <bits/stdc++.h>
#include <cstdint>
#include <type_traits>
#include <vector>
#include <algorithm>
using namespace std;
#define ll int64_t

int main()
{
    // freopen("speeding.in", "r", stdin);
    // freopen("speeding.out", "w", stdout);
    ios::sync_with_stdio(false);
    cin.tie(0);
    cout.tie(0);

    ll t;
    cin >> t;
    while(t--){
        ll n, c, d;
        cin >> n >> c >> d;
        vector<ll> vec;
        ll arr[n][n];
        bool check = true;
        for(ll i = 0; i < n * n; i++){
            ll k; 
            cin >> k;
            vec.push_back(k);
        }
        auto mi = min_element(vec.begin(), vec.end());
        ll mind = distance(vec.begin(), mi);
        for(ll i = 0; i < n; i++){
            if(i == 0) arr[i][0] = vec[mind];
            else arr[i][0] = arr[i - 1][0] + c;
            if(count(vec.begin(), vec.end(), arr[i][0]) > 0){
                auto u = find(vec.begin(), vec.end(), arr[i][0]);
                ll dist = distance(vec.begin(), u);
                vec.erase(vec.begin() + dist);
            }else{
                check = false;
                break;
            }
            for(ll w = 1; w < n; w++){
                arr[i][w] = arr[i][w - 1] + d;
                if(count(vec.begin(), vec.end(), arr[i][w]) > 0){
                auto l = find(vec.begin(), vec.end(), arr[i][w]);
                ll dista = distance(vec.begin(), l);
                vec.erase(vec.begin() + dista);
                }else{
                    check = false;
                }
            }
            if(check == false) break;
        }
        if(check == true) cout << "YES\n";
        else cout << "NO\n";
    }
}
/*
n c d
3 2 3
9 5 1 11 8
1 4 7
3 6 
*/