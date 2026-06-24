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
        ll n;
        cin >> n;
        vector<ll> vec(n);
        for(ll i = 0; i < n; i++){
            cin >> vec[i];
        }
        if(n == 1) cout << "-1";
        else{
            sort(vec.begin(), vec.end(), greater<>());
            for(ll i = 0; i < n; i++){
                cout << vec[i] << " ";
            }
       }
       cout << "\n";
    }
}