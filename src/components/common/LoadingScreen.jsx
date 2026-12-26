const LoadingScreen = () => {
  return (
    <div className="fixed inset-0 z-[9999] bg-black flex items-center justify-center">
      <div className="text-center">
        <div className="w-16 h-16 border-4 border-yellow-400 border-t-transparent rounded-full mx-auto mb-4 animate-spin"></div>
        <p className="text-white text-lg font-semibold tracking-widest uppercase">
          Loading
        </p>
      </div>
    </div>
  );
};

export default LoadingScreen;
