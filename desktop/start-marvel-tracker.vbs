Set WshShell = CreateObject("WScript.Shell")
Set FSO = CreateObject("Scripting.FileSystemObject")

Dim serverPath, updateResult
serverPath = FSO.BuildPath(FSO.GetParentFolderName(WScript.ScriptFullName), "server.mjs")
' Run on every open. The previous local server may still own port 5173.
updateResult = WshShell.Run("node """ & serverPath & """ --prepare", 0, True)
WshShell.Run "node """ & serverPath & """ --prepared", 0, False
WScript.Sleep 600

Dim chromePaths(3)
chromePaths(0) = WshShell.ExpandEnvironmentStrings("%ProgramFiles%\Google\Chrome\Application\chrome.exe")
chromePaths(1) = WshShell.ExpandEnvironmentStrings("%ProgramFiles(x86)%\Google\Chrome\Application\chrome.exe")
chromePaths(2) = WshShell.ExpandEnvironmentStrings("%LocalAppData%\Google\Chrome\Application\chrome.exe")
chromePaths(3) = WshShell.ExpandEnvironmentStrings("%ProgramFiles(x86)%\Microsoft\Edge\Application\msedge.exe")

Dim launched
launched = False
Dim i
For i = 0 To UBound(chromePaths)
  If FSO.FileExists(chromePaths(i)) Then
    WshShell.Run """" & chromePaths(i) & """ --app=http://localhost:5173", 1, False
    launched = True
    Exit For
  End If
Next

If Not launched Then
  WshShell.Run "http://localhost:5173", 1, False
End If
