% -------------------------------------------------------------------------
% Exercice 1 - Méthodes de bissection et fausse position
% f(x) = 1/cosh(x) - cos(x)
% -------------------------------------------------------------------------

clear; clc;

f = @(x) 1./cosh(x) - cos(x);

a = 0;      % intervalle intéressant [4,5] (f(4)>0, f(5)<0)
b = 10;
tol_list = [1e-2, 1e-4, 1e-8, 1e-16];

fprintf('\nExercice 1 - Racine de f(x) = 1/cosh(x) - cos(x) dans [%.1f, %.1f]\n\n', a, b);

for tol = tol_list
    fprintf('Tolérance = %.0e\n', tol);
    
    % Méthode de la bissection
    [racine_b, iter_b] = bissection(f, a, b, tol);
    fprintf('  Bissection    → racine = %.12f   (%d itérations)\n', racine_b, iter_b);
    
    % Méthode de la fausse position (régula falsi)
    [racine_fp, iter_fp] = fausse_position(f, a, b, tol);
    fprintf('  Fausse pos.   → racine = %.12f   (%d itérations)\n\n', racine_fp, iter_fp);
end

% -------------------------------------------------------------------------
% Fonction Bissection
% -------------------------------------------------------------------------
function [racine, iter] = bissection(f, a, b, tol, maxiter)
    if nargin < 5, maxiter = 200; end
    if f(a)*f(b) >= 0
    	fa = f(a);
    	fb = f(b);
    	fprintf('a= %.12f',fa);
    	fprintf('b= %.12f',fb);
        error('f(a) et f(b) doivent avoir des signes opposés');
    end
    
    iter = 0;
    while (b - a) > tol && iter < maxiter
        c = (a + b)/2;
        if f(a)*f(c) < 0
            b = c;
        else
            a = c;
        end
        iter = iter + 1;
    end
    racine = (a + b)/2;
end

% -------------------------------------------------------------------------
% Fonction Fausse position (Regula Falsi)
% -------------------------------------------------------------------------
function [racine, iter] = fausse_position(f, a, b, tol, maxiter)
    if nargin < 5, maxiter = 200; end
    if f(a)*f(b) >= 0
        error('f(a) et f(b) doivent avoir des signes opposés');
    end
    
    fa = f(a);
    fb = f(b);
    iter = 0;
    
    while (b - a) > tol && iter < maxiter
        c = a - fa * (b - a) / (fb - fa);
        fc = f(c);
        
        if fa * fc < 0
            b = c;
            fb = fc;
        else
            a = c;
            fa = fc;
        end
        iter = iter + 1;
    end
    racine = c;
end
