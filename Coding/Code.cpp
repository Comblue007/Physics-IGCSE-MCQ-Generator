// Made by Bekzodbek Asiljanov
#include <bits/stdc++.h>
#include <cstdint>
#include <type_traits>
#include <vector>
using namespace std;
#define ll int64_t

int main(){
    // freopen("speeding.in", "r", stdin);
    // freopen("speeding.out", "w", stdout);
    ios::sync_with_stdio(false);
    cin.tie(0);
    cout.tie(0);
    
    ll t;
    cin >> t;
    while(t--){
        ll a, b, c, m;
        cin >> a >> b >> c >> m;
        vector<ll> va(m / a), vb(m / b), vc(m / c);
        va[0] = a;
        vb[0] = b;
        vc[0] = c;
        ll cnt = 0;
        while(true){
            if(va.size() < m / a) va[cnt] = va[cnt - 1] + a;
            
        }
        
    }
}